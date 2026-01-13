import React from 'react';
import {
    Drawer,
    DrawerContent,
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
            <DrawerTitle className="text-2xl font-bold text-white">
            </DrawerTitle>
            <DrawerContent
                overlay={false}
                className="sm:max-w-[650px] bg-[#1d1d26] text-slate-100 border border-white/10 flex flex-col max-h-[100vh]"
            >
                <div className="flex flex-col flex-1 min-h-0 ">
                    <Markdown />
                </div>
            </DrawerContent>
        </Drawer>
    );
};



