import { AppRouter } from "./routes"
import { Providers } from './providers/index';

export const App = () => {
    return(
        <Providers>
            <AppRouter />
        </Providers>   
    )
}