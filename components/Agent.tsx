// "use client";
// import Image from "next/image";
// import {cn} from "@/lib/utils";
// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { vapi } from "@/lib/vapi.sdk";
// enum CallStatus {
//     INACTIVE = 'INACTIVE',
//     CONNECTING = 'CONNECTING',
//     ACTIVE = 'ACTIVE',
//     FINISHED = 'FINISHED',
// }
// interface SavedMessage {
//   role: "user" | "system" | "assistant";
//   content: string;
// }

// const Agent = ({ userName, userId, type}: AgentProps) => {
//     const router = useRouter();
//   const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
//   const [messages, setMessages] = useState<SavedMessage[]>([]);
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [lastMessage, setLastMessage] = useState<string>("");

//   useEffect(() => {
//   if (messages.length > 0) {
//     setLastMessage(messages[messages.length - 1].content);
//   }
// }, [messages]);
//   useEffect(() => {
//     const onCallStart = () => {
//       setCallStatus(CallStatus.ACTIVE);
//     };

//     const onCallEnd = () => {
//       setCallStatus(CallStatus.FINISHED);
//     };

//     const onMessage = (message: Message) => {
//       if (message.type === "transcript" && message.transcriptType === "final") {
//         const newMessage = { role: message.role, content: message.transcript };
//         setMessages((prev) => [...prev, newMessage]);
//       }
//     };

//     const onSpeechStart = () => {
//       console.log("speech start");
//       setIsSpeaking(true);
//     };

//     const onSpeechEnd = () => {
//       console.log("speech end");
//       setIsSpeaking(false);
//     };

//     const onError = (error: Error) => {
//       console.log("Error:", error);
//     };

//     vapi.on("call-start", onCallStart);
//     vapi.on("call-end", onCallEnd);
//     vapi.on("message", onMessage);
//     vapi.on("speech-start", onSpeechStart);
//     vapi.on("speech-end", onSpeechEnd);
//     vapi.on("error", onError);

//     return () => {
//       vapi.off("call-start", onCallStart);
//       vapi.off("call-end", onCallEnd);
//       vapi.off("message", onMessage);
//       vapi.off("speech-start", onSpeechStart);
//       vapi.off("speech-end", onSpeechEnd);
//       vapi.off("error", onError);
//     };
//   }, []);

//   useEffect(() =>{
//     if(callStatus === CallStatus.FINISHED) router.push("/");
//   },[messages, callStatus, type, userId])

//   const handleCall = async () => {
//     setCallStatus(CallStatus.CONNECTING); 
//       await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID!, {
//         variableValues: {
//           username: userName,
//           userid: userId,
//         },
//       });
//     }

//     const handleDisconnect = () => {
//     setCallStatus(CallStatus.FINISHED);
//     vapi.stop();
//   };
    
//   const latestMessage = messages[messages.length -1]?.content;
//   const isCallInactiveOrFinished = callStatus === CallStatus.INACTIVE || callStatus === CallStatus.FINISHED;
//     return (
//         <>
//         <div className="call-view">
//             <div className="card-interviewer">
//                 <div className="avatar">
//                     <Image src="/ai-avatar.png" alt="vapi" width={65} height={54} className="object-cover" />
//                     {isSpeaking && <span className="animate-speak" />}
//                 </div>
//                 <h3>AI Interviewer</h3>
//             </div>

//             <div className="card-border">
//                 <div className="card-content">
//                     <Image src="/user-avatar.png" alt="user avatar" width={540} height={540} className="rounded-full object-cover size-[120px]" />
//                     <h3>{userName}</h3>
//                 </div>
//             </div>
//         </div>
//             {messages.length > 0 && (
//                 <div className="transcript-border">
//                     <div className="transcript">
//                         <p key={lastMessage} className={cn('transition-opacity duration-500 opacity-0', 'animate-fadeIn opacity-100')}>
//                             {lastMessage}
//                         </p>
//                     </div>
//                 </div>
//             )}

//             <div className="w-full flex justify-center">
//                 {callStatus !== 'ACTIVE' ? (
//                     <button className="relative btn-call" onClick={handleCall}>
//                         <span className={cn('absolute animate-ping rounded-full opacity-75', callStatus !=='CONNECTING' &&'hidden')}
//                              />

//                             <span>
//                                 {isCallInactiveOrFinished ? 'Call' : '. . . '}
//                             </span>
//                     </button>
//                 ) : (
//                     <button className="btn-disconnect" onClick={handleDisconnect}>
//                         End
//                     </button>
//                 )}
//             </div>
//         </>
//     )
// }
// export default Agent




// "use client";

// import Image from "next/image";
// import { cn } from "@/lib/utils";
// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { vapi } from "@/lib/vapi.sdk";

// enum CallStatus {
//   INACTIVE = "INACTIVE",
//   CONNECTING = "CONNECTING",
//   ACTIVE = "ACTIVE",
//   FINISHED = "FINISHED",
// }

// interface SavedMessage {
//   role: "user" | "system" | "assistant";
//   content: string;
// }

// const Agent = ({ userName, userId, type }: AgentProps) => {
//   const router = useRouter();

//   const [callStatus, setCallStatus] = useState<CallStatus>(
//     CallStatus.INACTIVE
//   );
//   const [messages, setMessages] = useState<SavedMessage[]>([]);
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [lastMessage, setLastMessage] = useState<string>("");

//   // update last message
//   useEffect(() => {
//     if (messages.length > 0) {
//       setLastMessage(messages[messages.length - 1].content);
//     }
//   }, [messages]);

//   // Vapi listeners
//   useEffect(() => {
//     const onCallStart = () => {
//       console.log("CALL STARTED");
//       setCallStatus(CallStatus.ACTIVE);
//     };

//     const onCallEnd = () => {
//       console.log("CALL ENDED");
//       setCallStatus(CallStatus.FINISHED);
//     };

//     const onMessage = (message: any) => {
//       console.log("MESSAGE:", message);

//       if (
//         message.type === "transcript" &&
//         message.transcriptType === "final"
//       ) {
//         const newMessage = {
//           role: message.role,
//           content: message.transcript,
//         };
//         setMessages((prev) => [...prev, newMessage]);
//       }
//     };

//     const onSpeechStart = () => {
//       console.log("AI SPEAKING...");
//       setIsSpeaking(true);
//     };

//     const onSpeechEnd = () => {
//       console.log("AI STOPPED");
//       setIsSpeaking(false);
//     };

//     const onError = (error: any) => {
//       console.error("VAPI ERROR:", error);
//     };

//     vapi.on("call-start", onCallStart);
//     vapi.on("call-end", onCallEnd);
//     vapi.on("message", onMessage);
//     vapi.on("speech-start", onSpeechStart);
//     vapi.on("speech-end", onSpeechEnd);
//     vapi.on("error", onError);

//     return () => {
//       vapi.off("call-start", onCallStart);
//       vapi.off("call-end", onCallEnd);
//       vapi.off("message", onMessage);
//       vapi.off("speech-start", onSpeechStart);
//       vapi.off("speech-end", onSpeechEnd);
//       vapi.off("error", onError);
//     };
//   }, []);

//   // redirect after call ends
//   useEffect(() => {
//     if (callStatus === CallStatus.FINISHED) {
//       router.push("/");
//     }
//   }, [callStatus]);

//   // ✅ FIXED START CALL
//   const handleCall = async () => {
//     try {
//       setCallStatus(CallStatus.CONNECTING);

//       console.log("Starting call with assistant:", process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID);

//       await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID!, {
//         metadata: {
//           username: userName,
//           userid: userId,
//         },
//       });
//     } catch (err) {
//       console.error("START CALL ERROR:", err);
//       setCallStatus(CallStatus.INACTIVE);
//     }
//   };

//   const handleDisconnect = () => {
//     vapi.stop();
//     setCallStatus(CallStatus.FINISHED);
//   };

//   const isCallInactiveOrFinished =
//     callStatus === CallStatus.INACTIVE ||
//     callStatus === CallStatus.FINISHED;

//   return (
//     <>
//       <div className="call-view">
//         <div className="card-interviewer">
//           <div className="avatar">
//             <Image
//               src="/ai-avatar.png"
//               alt="vapi"
//               width={65}
//               height={54}
//               className="object-cover"
//             />
//             {isSpeaking && <span className="animate-speak" />}
//           </div>
//           <h3>AI Interviewer</h3>
//         </div>

//         <div className="card-border">
//           <div className="card-content">
//             <Image
//               src="/user-avatar.png"
//               alt="user avatar"
//               width={540}
//               height={540}
//               className="rounded-full object-cover size-[120px]"
//             />
//             <h3>{userName}</h3>
//           </div>
//         </div>
//       </div>

//       {messages.length > 0 && (
//         <div className="transcript-border">
//           <div className="transcript">
//             <p
//               key={lastMessage}
//               className={cn(
//                 "transition-opacity duration-500 opacity-0",
//                 "animate-fadeIn opacity-100"
//               )}
//             >
//               {lastMessage}
//             </p>
//           </div>
//         </div>
//       )}

//       <div className="w-full flex justify-center">
//         {callStatus !== "ACTIVE" ? (
//           <button className="relative btn-call" onClick={handleCall}>
//             <span
//               className={cn(
//                 "absolute animate-ping rounded-full opacity-75",
//                 callStatus !== "CONNECTING" && "hidden"
//               )}
//             />
//             <span>
//               {isCallInactiveOrFinished ? "Call" : ". . ."}
//             </span>
//           </button>
//         ) : (
//           <button className="btn-disconnect" onClick={handleDisconnect}>
//             End
//           </button>
//         )}
//       </div>
//     </>
//   );
// };

// export default Agent;



// "use client";

// import Image from "next/image";
// import { cn } from "@/lib/utils";
// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { vapi } from "@/lib/vapi.sdk";

// enum CallStatus {
//   INACTIVE = "INACTIVE",
//   CONNECTING = "CONNECTING",
//   ACTIVE = "ACTIVE",
//   FINISHED = "FINISHED",
// }

// interface SavedMessage {
//   role: "user" | "system" | "assistant";
//   content: string;
// }

// const Agent = ({ userName, userId, type, questions }: AgentProps) => {
//   const router = useRouter();

//   const [callStatus, setCallStatus] = useState<CallStatus>(
//     CallStatus.INACTIVE
//   );
//   const [messages, setMessages] = useState<SavedMessage[]>([]);
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [lastMessage, setLastMessage] = useState<string>("");

//   // update last message
//   useEffect(() => {
//     if (messages.length > 0) {
//       setLastMessage(messages[messages.length - 1].content);
//     }
//   }, [messages]);

//   // Vapi listeners
//   useEffect(() => {
//     const onCallStart = () => {
//       console.log("CALL STARTED");
//       setCallStatus(CallStatus.ACTIVE);
//     };

//     const onCallEnd = () => {
//       console.log("CALL ENDED");
//       setCallStatus(CallStatus.FINISHED);
//     };

//     const onMessage = (message: any) => {
//       console.log("MESSAGE:", message);

//       if (
//         message.type === "transcript" &&
//         message.transcriptType === "final"
//       ) {
//         const newMessage = {
//           role: message.role,
//           content: message.transcript,
//         };
//         setMessages((prev) => [...prev, newMessage]);
//       }
//     };

//     const onSpeechStart = () => {
//       console.log("AI SPEAKING...");
//       setIsSpeaking(true);
//     };

//     const onSpeechEnd = () => {
//       console.log("AI STOPPED");
//       setIsSpeaking(false);
//     };

//     const onError = (error: any) => {
//       console.error("VAPI ERROR:", error);
//     };

//     vapi.on("call-start", onCallStart);
//     vapi.on("call-end", onCallEnd);
//     vapi.on("message", onMessage);
//     vapi.on("speech-start", onSpeechStart);
//     vapi.on("speech-end", onSpeechEnd);
//     vapi.on("error", onError);

//     return () => {
//       vapi.off("call-start", onCallStart);
//       vapi.off("call-end", onCallEnd);
//       vapi.off("message", onMessage);
//       vapi.off("speech-start", onSpeechStart);
//       vapi.off("speech-end", onSpeechEnd);
//       vapi.off("error", onError);
//     };
//   }, []);

//   // redirect after call ends
//   useEffect(() => {
//     if (callStatus === CallStatus.FINISHED) {
//       router.push("/");
//     }
//   }, [callStatus]);

//   // ✅ UPDATED START CALL (ONLY IMPORTANT CHANGE)
//   const handleCall = async () => {
//     try {
//       setCallStatus(CallStatus.CONNECTING);

//       if (type === "generate") {
//         // 🟢 Generator Assistant
//         console.log("Starting Generator Assistant");

//         await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID!, {
//           metadata: {
//             username: userName,
//             userid: userId,
//           },
//         });
//       } else {
//         // 🔵 Interviewer Assistant
//         console.log("Starting Interviewer Assistant");

//         let formattedQuestions = "";

//         if (questions && questions.length > 0) {
//   console.log("RAW QUESTIONS:", questions);

//   formattedQuestions = questions
//     .map((q: string, i: number) => `${i + 1}. ${q}`)
//     .join("\n");

//   console.log("FORMATTED QUESTIONS:", formattedQuestions);
// }

//         await vapi.start(process.env.NEXT_PUBLIC_INTERVIEWER_ID!, {
//           metadata: {
//             questions: formattedQuestions,
//             username: userName,
//           },
//         });
//       }
//     } catch (err) {
//       console.error("START CALL ERROR:", err);
//       setCallStatus(CallStatus.INACTIVE);
//     }
//   };

//   const handleDisconnect = () => {
//     vapi.stop();
//     setCallStatus(CallStatus.FINISHED);
//   };

//   const isCallInactiveOrFinished =
//     callStatus === CallStatus.INACTIVE ||
//     callStatus === CallStatus.FINISHED;

//   return (
//     <>
//       <div className="call-view">
//         <div className="card-interviewer">
//           <div className="avatar">
//             <Image
//               src="/ai-avatar.png"
//               alt="vapi"
//               width={65}
//               height={54}
//               className="object-cover"
//             />
//             {isSpeaking && <span className="animate-speak" />}
//           </div>
//           <h3>AI Interviewer</h3>
//         </div>

//         <div className="card-border">
//           <div className="card-content">
//             <Image
//               src="/user-avatar.png"
//               alt="user avatar"
//               width={540}
//               height={540}
//               className="rounded-full object-cover size-[120px]"
//             />
//             <h3>{userName}</h3>
//           </div>
//         </div>
//       </div>

//       {messages.length > 0 && (
//         <div className="transcript-border">
//           <div className="transcript">
//             <p
//               key={lastMessage}
//               className={cn(
//                 "transition-opacity duration-500 opacity-0",
//                 "animate-fadeIn opacity-100"
//               )}
//             >
//               {lastMessage}
//             </p>
//           </div>
//         </div>
//       )}

//       <div className="w-full flex justify-center">
//         {callStatus !== "ACTIVE" ? (
//           <button className="relative btn-call" onClick={handleCall}>
//             <span
//               className={cn(
//                 "absolute animate-ping rounded-full opacity-75",
//                 callStatus !== "CONNECTING" && "hidden"
//               )}
//             />
//             <span>
//               {isCallInactiveOrFinished ? "Call" : ". . ."}
//             </span>
//           </button>
//         ) : (
//           <button className="btn-disconnect" onClick={handleDisconnect}>
//             End
//           </button>
//         )}
//       </div>
//     </>
//   );
// };

// export default Agent;










// "use client";

// import Image from "next/image";
// import { cn } from "@/lib/utils";
// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { vapi } from "@/lib/vapi.sdk";

// enum CallStatus {
//   INACTIVE = "INACTIVE",
//   CONNECTING = "CONNECTING",
//   ACTIVE = "ACTIVE",
//   FINISHED = "FINISHED",
// }

// interface SavedMessage {
//   role: "user" | "system" | "assistant";
//   content: string;
// }

// const Agent = ({
//   userName,
//   userId,
//   type,
//   questions,
//   interviewId,     // ✅ ADDED
//   feedbackId,      // ✅ ADDED
// }: AgentProps) => {
//   const router = useRouter();

//   const [callStatus, setCallStatus] = useState<CallStatus>(
//     CallStatus.INACTIVE
//   );
//   const [messages, setMessages] = useState<SavedMessage[]>([]);
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [lastMessage, setLastMessage] = useState<string>("");

//   // update last message
//   useEffect(() => {
//     if (messages.length > 0) {
//       setLastMessage(messages[messages.length - 1].content);
//     }
//   }, [messages]);

//   // Vapi listeners
//   useEffect(() => {
//     const onCallStart = () => {
//       console.log("CALL STARTED");
//       setCallStatus(CallStatus.ACTIVE);
//     };

//     const onCallEnd = () => {
//       console.log("CALL ENDED");
//       setCallStatus(CallStatus.FINISHED);
//     };

//     const onMessage = (message: any) => {
//       console.log("MESSAGE:", message);

//       if (
//         message.type === "transcript" &&
//         message.transcriptType === "final"
//       ) {
//         const newMessage = {
//           role: message.role,
//           content: message.transcript,
//         };
//         setMessages((prev) => [...prev, newMessage]);
//       }
//     };

//     const onSpeechStart = () => {
//       console.log("AI SPEAKING...");
//       setIsSpeaking(true);
//     };

//     const onSpeechEnd = () => {
//       console.log("AI STOPPED");
//       setIsSpeaking(false);
//     };

//     const onError = (error: any) => {
//       console.error("VAPI ERROR:", error);
//     };

//     vapi.on("call-start", onCallStart);
//     vapi.on("call-end", onCallEnd);
//     vapi.on("message", onMessage);
//     vapi.on("speech-start", onSpeechStart);
//     vapi.on("speech-end", onSpeechEnd);
//     vapi.on("error", onError);

//     return () => {
//       vapi.off("call-start", onCallStart);
//       vapi.off("call-end", onCallEnd);
//       vapi.off("message", onMessage);
//       vapi.off("speech-start", onSpeechStart);
//       vapi.off("speech-end", onSpeechEnd);
//       vapi.off("error", onError);
//     };
//   }, []);

//   // ✅ UPDATED: HANDLE FEEDBACK AFTER CALL
//   useEffect(() => {
//     const handleGenerateFeedback = async () => {
//       console.log("Generating feedback...");

//       const { success, feedbackId: id } = await createFeedback({
//         interviewId: interviewId!,
//         userId: userId!,
//         transcript: messages,
//         feedbackId,
//       });

//       if (success && id) {
//         router.push(`/interview/${interviewId}/feedback`);
//       } else {
//         console.log("Feedback failed");
//         router.push("/");
//       }
//     };

//     if (callStatus === CallStatus.FINISHED) {
//       if (type === "generate") {
//         router.push("/");
//       } else {
//         handleGenerateFeedback();
//       }
//     }
//   }, [callStatus, messages, interviewId, userId, feedbackId, router, type]);

//   // START CALL
//   const handleCall = async () => {
//     try {
//       setCallStatus(CallStatus.CONNECTING);

//       if (type === "generate") {
//         console.log("Starting Generator Assistant");

//         await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID!, {
//           metadata: {
//             username: userName,
//             userid: userId,
//           },
//         });
//       } else {
//         console.log("Starting Interviewer Assistant");

//         let formattedQuestions = "";

//         if (questions && questions.length > 0) {
//           console.log("RAW QUESTIONS:", questions);

//           formattedQuestions = questions
//             .map((q: string, i: number) => `${i + 1}. ${q}`)
//             .join("\n");

//           console.log("FORMATTED QUESTIONS:", formattedQuestions);
//         }

//         await vapi.start(process.env.NEXT_PUBLIC_INTERVIEWER_ID!, {
//           variableValues: {
//             questions: formattedQuestions,
//             username: userName,
//           },
//         });
//       }
//     } catch (err) {
//       console.error("START CALL ERROR:", err);
//       setCallStatus(CallStatus.INACTIVE);
//     }
//   };

//   const handleDisconnect = () => {
//     vapi.stop();
//     setCallStatus(CallStatus.FINISHED);
//   };

//   const isCallInactiveOrFinished =
//     callStatus === CallStatus.INACTIVE ||
//     callStatus === CallStatus.FINISHED;

//   return (
//     <>
//       <div className="call-view">
//         <div className="card-interviewer">
//           <div className="avatar">
//             <Image
//               src="/ai-avatar.png"
//               alt="vapi"
//               width={65}
//               height={54}
//               className="object-cover"
//             />
//             {isSpeaking && <span className="animate-speak" />}
//           </div>
//           <h3>AI Interviewer</h3>
//         </div>

//         <div className="card-border">
//           <div className="card-content">
//             <Image
//               src="/user-avatar.png"
//               alt="user avatar"
//               width={540}
//               height={540}
//               className="rounded-full object-cover size-[120px]"
//             />
//             <h3>{userName}</h3>
//           </div>
//         </div>
//       </div>

//       {messages.length > 0 && (
//         <div className="transcript-border">
//           <div className="transcript">
//             <p
//               key={lastMessage}
//               className={cn(
//                 "transition-opacity duration-500 opacity-0",
//                 "animate-fadeIn opacity-100"
//               )}
//             >
//               {lastMessage}
//             </p>
//           </div>
//         </div>
//       )}

//       <div className="w-full flex justify-center">
//         {callStatus !== "ACTIVE" ? (
//           <button className="relative btn-call" onClick={handleCall}>
//             <span
//               className={cn(
//                 "absolute animate-ping rounded-full opacity-75",
//                 callStatus !== "CONNECTING" && "hidden"
//               )}
//             />
//             <span>
//               {isCallInactiveOrFinished ? "Call" : ". . ."}
//             </span>
//           </button>
//         ) : (
//           <button className="btn-disconnect" onClick={handleDisconnect}>
//             End
//           </button>
//         )}
//       </div>
//     </>
//   );
// };

// export default Agent;



// "use client";

// import Image from "next/image";
// import { cn } from "@/lib/utils";
// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { vapi } from "@/lib/vapi.sdk";
// import { createFeedback } from "@/lib/actions/general.action"; // ✅ USE THIS

// enum CallStatus {
//   INACTIVE = "INACTIVE",
//   CONNECTING = "CONNECTING",
//   ACTIVE = "ACTIVE",
//   FINISHED = "FINISHED",
// }

// interface SavedMessage {
//   role: "user" | "system" | "assistant";
//   content: string;
// }

// const Agent = ({
//   userName,
//   userId,
//   type,
//   questions,
//   interviewId,
//   feedbackId,
// }: AgentProps) => {
//   const router = useRouter();

//   const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
//   const [messages, setMessages] = useState<SavedMessage[]>([]);
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [lastMessage, setLastMessage] = useState<string>("");

//   useEffect(() => {
//     if (messages.length > 0) {
//       setLastMessage(messages[messages.length - 1].content);
//     }
//   }, [messages]);

//   // Vapi listeners
//   useEffect(() => {
//     const onCallStart = () => {
//       console.log("CALL STARTED");
//       setCallStatus(CallStatus.ACTIVE);
//     };

//     const onCallEnd = () => {
//       console.log("CALL ENDED");
//       setCallStatus(CallStatus.FINISHED);
//     };

//     const onMessage = (message: any) => {
//       console.log("MESSAGE:", message);

//       // ✅ ONLY FINAL TRANSCRIPTS (IMPORTANT)
//       if (
//         message.type === "transcript" &&
//         message.transcriptType === "final"
//       ) {
//         const newMessage = {
//           role: message.role,
//           content: message.transcript,
//         };

//         setMessages((prev) => [...prev, newMessage]);
//       }
//     };

//     const onSpeechStart = () => setIsSpeaking(true);
//     const onSpeechEnd = () => setIsSpeaking(false);

//     vapi.on("call-start", onCallStart);
//     vapi.on("call-end", onCallEnd);
//     vapi.on("message", onMessage);
//     vapi.on("speech-start", onSpeechStart);
//     vapi.on("speech-end", onSpeechEnd);

//     return () => {
//       vapi.off("call-start", onCallStart);
//       vapi.off("call-end", onCallEnd);
//       vapi.off("message", onMessage);
//       vapi.off("speech-start", onSpeechStart);
//       vapi.off("speech-end", onSpeechEnd);
//     };
//   }, []);

//   // ✅ FIXED FEEDBACK (NO API CALL)
//   useEffect(() => {
//     const handleGenerateFeedback = async () => {
//       console.log("Generating feedback...");
//       console.log("MESSAGES:", messages);

//       const { success, feedbackId: id } = await createFeedback({
//         interviewId: interviewId!,
//         userId: userId!,
//         transcript: messages,
//         feedbackId,
//       });

//       console.log("FEEDBACK RESULT:", success, id);

//       if (success && id) {
//         router.push(`/interview/${interviewId}/feedback`);
//       } else {
//         console.log("Feedback failed");
//         router.push("/");
//       }
//     };

//     if (callStatus === CallStatus.FINISHED) {
//       if (type === "generate") {
//         router.push("/");
//       } else {
//         handleGenerateFeedback();
//       }
//     }
//   }, [callStatus, messages, interviewId, userId, feedbackId, router, type]);

//   // START CALL
//   const handleCall = async () => {
//     try {
//       setCallStatus(CallStatus.CONNECTING);

//       if (type === "generate") {
//         await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID!, {
//           metadata: {
//             username: userName,
//             userid: userId,
//           },
//         });
//       } else {
//         let formattedQuestions = "";

//         if (questions && questions.length > 0) {
//           formattedQuestions = questions
//             .map((q: string) => q) // ✅ REMOVE numbering (natural flow)
//             .join("\n");
//         }

//         await vapi.start(process.env.NEXT_PUBLIC_INTERVIEWER_ID!, {
//           variableValues: {
//             questions: formattedQuestions,
//             username: userName,
//           },
//         });
//       }
//     } catch (err) {
//       console.error("START CALL ERROR:", err);
//       setCallStatus(CallStatus.INACTIVE);
//     }
//   };

//   const handleDisconnect = () => {
//     vapi.stop();
//     setCallStatus(CallStatus.FINISHED);
//   };

//   return (
//     <>
//       <div className="call-view">
//         <div className="card-interviewer">
//           <div className="avatar">
//             <Image src="/ai-avatar.png" alt="vapi" width={65} height={54} />
//             {isSpeaking && <span className="animate-speak" />}
//           </div>
//           <h3>AI Interviewer</h3>
//         </div>

//         <div className="card-border">
//           <div className="card-content">
//             <Image src="/user-avatar.png" alt="user" width={120} height={120} />
//             <h3>{userName}</h3>
//           </div>
//         </div>
//       </div>

//       {messages.length > 0 && (
//         <div className="transcript-border">
//           <div className="transcript">
//             <p key={lastMessage}>{lastMessage}</p>
//           </div>
//         </div>
//       )}

//       <div className="w-full flex justify-center">
//         {callStatus !== "ACTIVE" ? (
//           <button className="btn-call" onClick={handleCall}>
//             {callStatus === "INACTIVE" || callStatus === "FINISHED"
//               ? "Call"
//               : "..."}
//           </button>
//         ) : (
//           <button className="btn-disconnect" onClick={handleDisconnect}>
//             End
//           </button>
//         )}
//       </div>
//     </>
//   );
// };

// export default Agent;








"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react"; // ✅ added useRef
import { useRouter } from "next/navigation";
import { vapi } from "@/lib/vapi.sdk";
import { createFeedback } from "@/lib/actions/general.action";

enum CallStatus {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

interface SavedMessage {
  role: "user" | "system" | "assistant";
  content: string;
}

const Agent = ({
  userName,
  userId,
  type,
  questions,
  interviewId,
  feedbackId,
}: AgentProps) => {
  const router = useRouter();

  const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
  const [messages, setMessages] = useState<SavedMessage[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastMessage, setLastMessage] = useState<string>("");

  // ✅ THE FIX - ref always holds latest messages
  const messagesRef = useRef<SavedMessage[]>([]);

  useEffect(() => {
    if (messages.length > 0) {
      setLastMessage(messages[messages.length - 1].content);
    }
  }, [messages]);

  // Vapi listeners
  useEffect(() => {
    const onCallStart = () => {
      console.log("CALL STARTED");
      setCallStatus(CallStatus.ACTIVE);
    };

    const onCallEnd = () => {
      console.log("CALL ENDED");
      setCallStatus(CallStatus.FINISHED);
    };

    const onMessage = (message: any) => {
      console.log("MESSAGE:", message);

      if (
        message.type === "transcript" &&
        message.transcriptType === "final"
      ) {
        const newMessage = {
          role: message.role,
          content: message.transcript,
        };

        // ✅ update BOTH state and ref together
        setMessages((prev) => {
          const updated = [...prev, newMessage];
          messagesRef.current = updated; // ✅ ref always has latest
          return updated;
        });
      }
    };

    const onSpeechStart = () => setIsSpeaking(true);
    const onSpeechEnd = () => setIsSpeaking(false);

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("message", onMessage);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);

    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnd);
      vapi.off("message", onMessage);
      vapi.off("speech-start", onSpeechStart);
      vapi.off("speech-end", onSpeechEnd);
    };
  }, []);

  useEffect(() => {
    const handleGenerateFeedback = async () => {
      console.log("Generating feedback...");
      console.log("MESSAGES:", messagesRef.current); // ✅ use ref, not state

      const { success, feedbackId: id } = await createFeedback({
        interviewId: interviewId!,
        userId: userId!,
        transcript: messagesRef.current, // ✅ use ref, not state
        feedbackId,
      });

      console.log("FEEDBACK RESULT:", success, id);

      if (success && id) {
        router.push(`/interview/${interviewId}/feedback`);
      } else {
        console.log("Feedback failed");
        router.push("/");
      }
    };

    if (callStatus === CallStatus.FINISHED) {
      if (type === "generate") {
        router.push("/");
      } else {
        handleGenerateFeedback();
      }
    }
  }, [callStatus]); // ✅ ONLY depend on callStatus, not messages

  const handleCall = async () => {
    try {
      setCallStatus(CallStatus.CONNECTING);

      if (type === "generate") {
        await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID!, {
          metadata: {
            username: userName,
            userid: userId,
          },
        });
      } else {
        let formattedQuestions = "";

        if (questions && questions.length > 0) {
          formattedQuestions = questions.map((q: string) => q).join("\n");
        }

        await vapi.start(process.env.NEXT_PUBLIC_INTERVIEWER_ID!, {
          variableValues: {
            questions: formattedQuestions,
            username: userName,
          },
        });
      }
    } catch (err) {
      console.error("START CALL ERROR:", err);
      setCallStatus(CallStatus.INACTIVE);
    }
  };

  const handleDisconnect = () => {
    vapi.stop();
    setCallStatus(CallStatus.FINISHED);
  };

  return (
    <>
      <div className="call-view">
        <div className="card-interviewer">
          <div className="avatar">
            <Image src="/ai-avatar.png" alt="vapi" width={65} height={54} />
            {isSpeaking && <span className="animate-speak" />}
          </div>
          <h3>AI Interviewer</h3>
        </div>

        <div className="card-border">
          <div className="card-content">
            <Image src="/user-avatar.png" alt="user" width={120} height={120} />
            <h3>{userName}</h3>
          </div>
        </div>
      </div>

      {messages.length > 0 && (
        <div className="transcript-border">
          <div className="transcript">
            <p key={lastMessage}>{lastMessage}</p>
          </div>
        </div>
      )}

      <div className="w-full flex justify-center">
        {callStatus !== "ACTIVE" ? (
          <button className="btn-call" onClick={handleCall}>
            {callStatus === "INACTIVE" || callStatus === "FINISHED"
              ? "Call"
              : "..."}
          </button>
        ) : (
          <button className="btn-disconnect" onClick={handleDisconnect}>
            End
          </button>
        )}
      </div>
    </>
  );
};

export default Agent;