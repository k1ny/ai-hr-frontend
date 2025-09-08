import { PageLayout } from "@/layouts/page";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/shared/ui/input-otp";
import { Label } from "@/shared/ui/label";
import { VoiceIndicator } from "./voice-indicator";


export const ConversationPage = () => {
  const sessionId = "244132";
  const text = "Hello, world!";

  return (
    <PageLayout>
      <div className="flex flex-col items-center justify-center gap-12 mt-8">
        <div className="flex flex-col gap-1 items-center">
          <Label>Код сессии</Label>
          <InputOTP maxLength={6} value={sessionId} disabled>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <div className="border rounded-xl p-4 min-w-[900px] min-h-[400px]">{text}</div>

        <VoiceIndicator />
      </div>
    </PageLayout>
  );
};
