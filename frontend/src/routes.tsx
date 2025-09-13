
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import { Chat } from './Chat';
import App from './App';
interface AppRoutesProps {
    children: React.ReactNode;
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const AppRoutes = ({ children }: AppRoutesProps) => {
    return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/chat" element={<Chat />} />
        </Routes>
    </BrowserRouter>
    );
}