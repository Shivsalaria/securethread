
import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import './terminal.css';
import Tool from './Tool';

interface TerminalLine {
    text: string;
    type: 'command' | 'output' | 'error' | 'system';
}

interface SessionInitData {
    user: string;
    hostname: string;
    cwd: string;
}

interface CommandOutputData {
    output: string;
    error?: boolean;
    cwd?: string;
}

interface CompletionsData {
    completions: string[];
}

interface TerminalProps {
    onCommandSubmit: (command: string) => void;
}

const Terminal = ({ onCommandSubmit }: TerminalProps) => {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [output, setOutput] = useState<TerminalLine[]>([]);
    const [prompt, setPrompt] = useState('$ ');
    const [socket, setSocket] = useState<ReturnType<typeof io> | null>(null);
    const [connected, setConnected] = useState(false);
    const [completions, setCompletions] = useState<string[]>([]);
    const [showCompletions, setShowCompletions] = useState(false);

    const terminalRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const newSocket = io('http://localhost:4000');
        // const newSocket = io('http://192.168.23.167:4000');

        newSocket.on('connect', () => {
            setConnected(true);
            setOutput(prev => [
                ...prev,
                { text: 'Connected to shell server', type: 'system' }
            ]);
        });

        newSocket.on('disconnect', () => {
            setConnected(false);
            setOutput(prev => [
                ...prev,
                { text: 'Disconnected from shell server', type: 'system' }
            ]);
        });

        newSocket.on('session-init', (data: SessionInitData) => {
            const { user, hostname, cwd } = data;
            setPrompt(`${user}@${hostname}:${cwd.split('/').pop()}$ `);
            setOutput(prev => [
                ...prev,
                { text: 'Shell session initialized', type: 'system' }
            ]);
        });

        newSocket.on('command-output', (data: CommandOutputData) => {
            const { output: commandOutput, error, cwd } = data;

            if (commandOutput && commandOutput.trim()) {
                setOutput(prev => [
                    ...prev,
                    { text: commandOutput, type: error ? 'error' : 'output' }
                ]);
            }

            if (cwd) {
                setPrompt(prev => {
                    const parts = prev.split(':');
                    return `${parts[0]}:${cwd.split('/').pop()}$ `;
                });
            }

            if (inputRef.current) {
                inputRef.current.focus();
            }
        });

        newSocket.on('completions', (data: CompletionsData) => {
            setCompletions(data.completions || []);
            setShowCompletions(data.completions && data.completions.length > 0);
        });

        setSocket(newSocket);

        return () => {
            newSocket.disconnect();
        };
    }, []);

    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [output]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!input.trim() || !connected) return;

        // Add command to output display
        setOutput(prev => [
            ...prev,
            { text: `${prompt}${input}`, type: 'command' }
        ]);

        // Send command to server
        if (socket) {
            socket.emit('execute-command', { command: input });
        }

        // Call the onCommandSubmit prop
        onCommandSubmit(input);

        // Add to history and reset input
        setHistory(prev => [...prev, input]);
        setHistoryIndex(-1);
        setInput('');
        setShowCompletions(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (history.length > 0) {
                const newIndex = historyIndex < history.length - 1 ? historyIndex + 1 : historyIndex;
                setHistoryIndex(newIndex);
                setInput(history[history.length - 1 - newIndex] || '');
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                const newIndex = historyIndex - 1;
                setHistoryIndex(newIndex);
                setInput(history[history.length - 1 - newIndex] || '');
            } else if (historyIndex === 0) {
                setHistoryIndex(-1);
                setInput('');
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();

            if (showCompletions && completions.length === 1) {
                // Auto-complete if only one option
                setInput(input + completions[0].substring(input.length));
                setShowCompletions(false);
            } else if (!showCompletions) {
                // Request completions
                if (socket) {
                    socket.emit('get-completions', { input });
                }
            }
        } else {
            setShowCompletions(false);
        }
    };

    return (
        <div className="flex ">
            <div className="w-[70%] border-r border-slate-200">
                <div className="terminal-split-container">
                    <div className="terminal-section">
                        <div className="terminal-container">
                            <div className="terminal-header">
                                <div className="terminal-title">Shell Terminal</div>
                                <div className="terminal-buttons">
                                    <span className="terminal-button terminal-button-close"></span>
                                    <span className="terminal-button terminal-button-minimize"></span>
                                    <span className="terminal-button terminal-button-maximize"></span>
                                </div>
                            </div>

                            <div className="terminal-body" ref={terminalRef}>
                                {output.map((line, index) => (
                                    <div key={index} className={`terminal-line terminal-${line.type}`}>
                                        {line.text}
                                    </div>
                                ))}

                                <form onSubmit={handleSubmit} className="terminal-input-form">
                                    <span className="terminal-prompt">{prompt}</span>
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        className="terminal-input"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        autoFocus
                                        spellCheck="false"
                                        autoComplete="off"
                                    />
                                </form>

                                {showCompletions && (
                                    <div className="terminal-completions">
                                        {completions.map((completion, index) => (
                                            <div
                                                key={index}
                                                className="terminal-completion-item"
                                                onClick={() => {
                                                    setInput(input + completion.substring(input.length));
                                                    setShowCompletions(false);
                                                    if (inputRef.current) {
                                                        inputRef.current.focus();
                                                    }
                                                }}
                                            >
                                                {completion}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>



                </div>
            </div>

            <div className="w-[30%]">
                <Tool setTerminalInput={setInput} />
            </div>
        </div>
    );
};

export default Terminal; 
