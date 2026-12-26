import {requireChatGPTUser} from './chatgpt-auth';
import Control from './control';
export const dynamic='force-dynamic';
export default async function Page(){await requireChatGPTUser('/');return <Control/>}
