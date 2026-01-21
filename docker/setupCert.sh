
set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
BLUE='\033[0;34m'
NC='\033[0m'

CERTS_DIR="./certs"

echo -e "${BLUE}"
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║     RTF Server - SSL Certificate Setup                         ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# ============================================================================
# Detect OS
# ============================================================================
detect_os() {
    if [[ "$OSTYPE" == "linux-gnu"* ]]; then
        if command -v apt-get &> /dev/null; then
            echo "debian"
        elif command -v dnf &> /dev/null; then
            echo "fedora"
        elif command -v pacman &> /dev/null; then
            echo "arch"
        else
            echo "linux"
        fi
    elif [[ "$OSTYPE" == "darwin"* ]]; then
        echo "macos"
    elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "win32" ]]; then
        echo "windows"
    else
        echo "unknown"
    fi
}

# ============================================================================
# Install mkcert
# ============================================================================
install_mkcert() {
    local os=$(detect_os)
    echo -e "${CYAN}[1/4] Checking mkcert installation...${NC}"

    if command -v mkcert &> /dev/null; then
        echo -e "${GREEN}  ✓ mkcert is already installed${NC}"
        return 0
    fi

    echo -e "${YELLOW}  mkcert not found, installing...${NC}"

    case $os in
        debian)
            echo -e "${CYAN}  Installing mkcert via apt...${NC}"
            sudo apt-get update -qq
            sudo apt-get install -y -qq libnss3-tools mkcert 2>/dev/null || {
                # If mkcert not in apt, install via binary
                echo -e "${YELLOW}  mkcert not in apt, downloading binary...${NC}"
                curl -JLO "https://dl.filippo.io/mkcert/latest?for=linux/amd64"
                chmod +x mkcert-v*-linux-amd64
                sudo mv mkcert-v*-linux-amd64 /usr/local/bin/mkcert
            }
            ;;
        fedora)
            echo -e "${CYAN}  Installing mkcert via dnf...${NC}"
            sudo dnf install -y mkcert
            ;;
        arch)
            echo -e "${CYAN}  Installing mkcert via pacman...${NC}"
            sudo pacman -S --noconfirm mkcert
            ;;
        macos)
            echo -e "${CYAN}  Installing mkcert via brew...${NC}"
            brew install mkcert
            brew install nss  # For Firefox support
            ;;
        windows)
            echo -e "${CYAN}  Installing mkcert via choco...${NC}"
            choco install mkcert
            ;;
        *)
            echo -e "${RED}  ✗ Unknown OS. Please install mkcert manually:${NC}"
            echo -e "${YELLOW}    https://github.com/FiloSottile/mkcert#installation${NC}"
            exit 1
            ;;
    esac

    if command -v mkcert &> /dev/null; then
        echo -e "${GREEN}  ✓ mkcert installed successfully${NC}"
    else
        echo -e "${RED}  ✗ Failed to install mkcert${NC}"
        exit 1
    fi
}

# ============================================================================
# Install local CA
# ============================================================================
install_ca() {
    echo -e "${CYAN}[2/4] Installing local Certificate Authority...${NC}"
    echo -e "${YELLOW}  This may ask for your password to add CA to system trust store${NC}"

    if mkcert -install 2>&1 | grep -q "already installed"; then
        echo -e "${GREEN}  ✓ Local CA already installed${NC}"
    else
        mkcert -install
        echo -e "${GREEN}  ✓ Local CA installed successfully${NC}"
    fi

    echo -e "${CYAN}  CA location: $(mkcert -CAROOT)${NC}"
}

# ============================================================================
# Generate certificates
# ============================================================================
generate_certificates() {
    echo -e "${CYAN}[3/4] Generating SSL certificates...${NC}"

    # Create certs directory
    mkdir -p "$CERTS_DIR"

    # Check if certificates already exist
    if [ -f "$CERTS_DIR/cert.pem" ] && [ -f "$CERTS_DIR/key.pem" ]; then
        echo -e "${YELLOW}  Certificates already exist. Regenerate? (y/N): ${NC}"
        read -r response
        if [[ ! "$response" =~ ^[Yy]$ ]]; then
            echo -e "${GREEN}  ✓ Using existing certificates${NC}"
            return 0
        fi
    fi

    # Generate certificates
    cd "$CERTS_DIR"
    mkcert localhost 127.0.0.1 ::1

    # Rename to expected names
    mv localhost+2.pem cert.pem 2>/dev/null || mv localhost+*.pem cert.pem
    mv localhost+2-key.pem key.pem 2>/dev/null || mv localhost+*-key.pem key.pem

    cd - > /dev/null

    echo -e "${GREEN}  ✓ Certificates generated:${NC}"
    ls -la "$CERTS_DIR/"
}

# ============================================================================
# Update docker-compose
# ============================================================================
update_docker_compose() {
    echo -e "${CYAN}[4/4] Configuring docker-compose...${NC}"

    if [ -f "docker-compose.yml" ]; then
        # Check if already configured for local certs
        if grep -q "^\s*- ./certs:/usr/src/app/certs" docker-compose.yml; then
            echo -e "${GREEN}  ✓ docker-compose.yml already configured for local certificates${NC}"
        else
            echo -e "${YELLOW}  To use the generated certificates, update docker-compose.yml:${NC}"
            echo -e "${CYAN}"
            echo "  Change:"
            echo "    - rtf-certs:/usr/src/app/certs"
            echo ""
            echo "  To:"
            echo "    - ./certs:/usr/src/app/certs:ro"
            echo -e "${NC}"
        fi
    fi
}

# ============================================================================
# Main
# ============================================================================
main() {
    install_mkcert
    echo ""
    install_ca
    echo ""
    generate_certificates
    echo ""
    update_docker_compose

    echo ""
    echo -e "${GREEN}╔════════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║     SSL Certificate Setup Complete!                            ║${NC}"
    echo -e "${GREEN}╚════════════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${CYAN}Next steps:${NC}"
    echo -e "  1. Update docker-compose.yml to mount local certs:"
    echo -e "     ${YELLOW}- ./certs:/usr/src/app/certs:ro${NC}"
    echo ""
    echo -e "  2. Start the server:"
    echo -e "     ${YELLOW}docker-compose up -d${NC}"
    echo ""
    echo -e "  3. Access at: ${GREEN}https://localhost:3000${NC}"
    echo -e "     (No browser warnings!)"
    echo ""
}

main "$@"
 