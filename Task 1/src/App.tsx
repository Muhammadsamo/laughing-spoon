import { ProductProvider } from './context/ProductContext';
import ListingPage from './components/ListingPage';

export default function App() {
  return (
    <ProductProvider>
      <ListingPage />
    </ProductProvider>
  );
}
