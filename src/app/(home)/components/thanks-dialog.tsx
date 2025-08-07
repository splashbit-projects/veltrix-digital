'use client';

import {
  Content,
  Description,
  Overlay,
  Portal,
  Root,
  Title as DialogTitle,
  Trigger,
} from '@radix-ui/react-dialog';

export const ThanksDialog = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) => {
  return (
    <Root open={isOpen} onOpenChange={setIsOpen}>
      <Trigger />
      <Portal>
        <Overlay className="fixed inset-0 z-[50] bg-black/15 backdrop-blur-xl" />
        <Content className="fixed top-1/2 left-1/2 z-[60] flex w-[565px] -translate-x-1/2 -translate-y-1/2 flex-col bg-white px-6 py-8 focus:outline-none max-md:w-[96%]">
          <DialogTitle />
          <Description asChild>
            <section className="flex flex-col gap-[18px] text-center">
              <h3 className="text-5xl font-bold text-[#0C0C0C]">Thanks!</h3>
              <p className="text-[22px] text-[#0C0C0C]">
                You’ll be the first to know when we go live!
              </p>
              <span className="h-[1px] w-full bg-[#43C7FF]" />
            </section>
          </Description>
        </Content>
      </Portal>
    </Root>
  );
};
