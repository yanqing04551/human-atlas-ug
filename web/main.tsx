import {createRoot} from 'react-dom/client';
import Home from '../app/page';
import {LangProvider} from '../app/i18n';
import '../app/globals.css';
createRoot(document.getElementById('root')!).render(<LangProvider><Home/></LangProvider>);
