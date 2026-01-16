import React from 'react';
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle
} from '@/components/ui/drawer';
import Markdown from './markdown';

interface MarkdownDrawerProps {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export const MarkdownDrawer: React.FC<MarkdownDrawerProps> = ({ open, onOpenChange }) => {
    return (
        <Drawer modal={false} open={open} onOpenChange={onOpenChange}>
            <DrawerContent
                overlay={false}
                defaultSize={25}
                minSize={25}
                maxSize={70}
                className="p-0"
            >
                <div className="h-full w-full flex flex-col bg-[#1d1d26] text-slate-100">
                    <DrawerHeader className="flex flex-row items-center justify-between px-4 py-3 border-b border-white/10 bg-[#1d1d26] flex-shrink-0">
                        <DrawerTitle className="text-xl font-semibold text-white">
                            Read Me
                        </DrawerTitle>
                    </DrawerHeader>
                    <div className="flex-1 min-h-0 overflow-hidden p-4">
                        <Markdown />
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    );
};



