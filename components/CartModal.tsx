import React, { useState, useMemo, useEffect } from 'react';
import { CartItem } from '../types';
import { DELIVERY_FEE, RESTAURANT_ADDRESS } from '../constants';
import { TIME_SLOTS_CSV_URL } from '../config/googleSheet';
import XMarkIcon from './icons/XMarkIcon';
import TrashIcon from './icons/TrashIcon';
import QuantitySelector from './QuantitySelector';
import LocationMarkerIcon from './icons/LocationMarkerIcon';
import PickupIcon from './icons/PickupIcon';
import DeliveryIcon from './icons/DeliveryIcon';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

type DaySlotsMap = Record<string, string>;
type TimeSlotsConfig = Record<string, DaySlotsMap>;

// Funzione per scaricare e analizzare il CSV da Google Sheets
const fetchAndParseTimeSlots = async (): Promise<TimeSlotsConfig> => {
    // Fix: This comparison was causing a type error because the constant URL will never equal the placeholder string.
    if (!TIME_SLOTS_CSV_URL) {
        console.error("URL del Google Sheet non configurato in config/googleSheet.ts");
        return {};
    }
    try {
        const response = await fetch(TIME_SLOTS_CSV_URL);
        if (!response.ok) throw new Error('Network response was not ok.');
        
        const csvText = await response.text();
        const rows = csvText.split('\n').slice(1); // Salta l'intestazione
        
        const config: TimeSlotsConfig = {
            monday: {}, tuesday: {}, wednesday: {}, thursday: {}, 
            friday: {}, saturday: {}, sunday: {}
        };

        rows.forEach(row => {
            const [day, time, status] = row.split(',').map(s => s.trim());
            if (day && time && status && config[day]) {
                config[day][time] = status;
            }
        });
        return config;
    } catch (error) {
        console.error("Errore nel recuperare o analizzare gli orari:", error);
        return {}; // Restituisce un oggetto vuoto in caso di errore
    }
};


const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) => {
  const [deliveryType, setDeliveryType] = useState<'pickup' | 'delivery'>('pickup');
  const [address, setAddress] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [timeSlot, setTimeSlot] = useState('asap');
  const [isLocating, setIsLocating] = useState(false);
  
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [isLoadingTimes, setIsLoadingTimes] = useState(true);

  useEffect(() => {
      if (isOpen) {
          setIsLoadingTimes(true);
          const loadTimeSlots = async () => {
              const config = await fetchAndParseTimeSlots();
              const today = new Date();
              const dayOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][today.getDay()];
              const daySlots = config[dayOfWeek] || {};
              
              const availableSlots = Object.entries(daySlots)
                  .filter(([_, status]) => status === 'available')
                  .map(([time]) => time);
              
              setTimeSlots(availableSlots);
              setIsLoadingTimes(false);
          };
          loadTimeSlots();
      }
  }, [isOpen]);


  const baseTotalPrice = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.finalPrice * item.quantity, 0);
  }, [cartItems]);

  const finalTotalPrice = useMemo(() => {
    return deliveryType === 'delivery' ? baseTotalPrice + DELIVERY_FEE : baseTotalPrice;
  }, [baseTotalPrice, deliveryType]);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
          setAddress(mapsLink);
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting location: ", error);
          alert("Impossibile recuperare la posizione. Assicurati di aver dato i permessi.");
          setIsLocating(false);
        }
      );
    } else {
      alert("La geolocalizzazione non è supportata da questo browser.");
    }
  };

  const handleSendWhatsApp = async () => {
    if (!customerName.trim()) {
        alert("Per favore, inserisci nome e cognome.");
        return;
    }
    if (deliveryType === 'delivery' && !address.trim()) {
      alert("Per favore, inserisci un indirizzo o rileva la tua posizione per la consegna.");
      return;
    }
    
    // Il resto della funzione rimane invariato...
    const whatsappNumber = "3908251728034";
    let message = `🍔 *NUOVO ORDINE - PANE & CAFFÈ* ☕\n\n`;
    message += `*Cliente:* ${customerName}\n`;
    message += `*Modalità:* ${deliveryType === 'delivery' ? 'Consegna a Domicilio' : 'Ritiro in Sede'}\n`;
    message += `*Orario Richiesto:* ${timeSlot === 'asap' ? 'Il prima possibile' : timeSlot}\n`;
    message += `_(attendo conferma orario via WhatsApp)_\n\n`;
    
    message += "📝 *RIEPILOGO ORDINE:*\n";
    message += "-----------------------------------\n";

    cartItems.forEach(item => {
      message += `*${item.quantity}x* ${item.product.name}`;
      if (item.variant === 'menu') message += ` *(Menù)*`;
      message += ` - *€${(item.finalPrice * item.quantity).toFixed(2)}*\n`;
      
      if (item.variant === 'menu') {
          message += `   - Bibita: ${item.selectedDrink?.name}\n`;
          if (item.selectedFrySauces && item.selectedFrySauces.length > 0) {
            message += `   - Salse Patatine: ${item.selectedFrySauces.join(', ')}\n`;
          }
      }
      if (item.removedIngredients.length > 0) {
          message += `   - Senza: ${item.removedIngredients.join(', ')}\n`;
      }
      if (item.addedExtras.length > 0) {
          const extrasString = item.addedExtras.map(e => `${e.name} (+€${e.price.toFixed(2)})`).join(', ');
          message += `   - Extra: ${extrasString}\n`;
      }
      if (item.notes) message += `   - Nota: _${item.notes}_\n`;
    });

    message += "-----------------------------------\n";
    if (deliveryType === 'delivery') {
        message += `Subtotale: €${baseTotalPrice.toFixed(2)}\n`;
        message += `Costo Consegna: €${DELIVERY_FEE.toFixed(2)}\n`;
    }
    message += `*TOTALE:* *€${finalTotalPrice.toFixed(2)}*\n\n`;
    
    if (deliveryType === 'delivery') {
        message += `📍 *INDIRIZZO DI CONSEGNA:*\n${address}\n\n`;
    } else {
        message += `🏠 *INDIRIZZO DI RITIRO:*\n${RESTAURANT_ADDRESS}\n\n`;
    }

    message += "Grazie!";

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  useEffect(() => {
    if (!isOpen) {
        setDeliveryType('pickup');
        setTimeSlot('asap');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center" onClick={onClose}>
      <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="text-2xl font-bold text-white">Il Tuo Ordine</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700" aria-label="Chiudi carrello"><XMarkIcon className="h-6 w-6" /></button>
        </div>

        <div className="p-4 flex-grow overflow-y-auto scrollbar-hide">
          {cartItems.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Il carrello è vuoto.</p>
          ) : (
            <>
              <div className="flex justify-end mb-2">
                <button onClick={onClearCart} className="text-sm text-red-500 hover:text-red-400">Svuota carrello</button>
              </div>
              <ul className="divide-y divide-gray-700">
                {cartItems.map(item => (
                    <li key={item.id} className="py-4 flex items-start space-x-4">
                      <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded-md" />
                      <div className="flex-grow">
                        <p className="font-bold text-white">{item.product.name} {item.variant === 'menu' ? '(Menù)' : ''}</p>
                        <div className="text-xs text-gray-400 space-y-1 mt-1">
                            {item.variant === 'menu' && <p>Bibita: {item.selectedDrink?.name}</p>}
                            {item.removedIngredients.length > 0 && <p>Senza: {item.removedIngredients.join(', ')}</p>}
                            {item.addedExtras.length > 0 && <p>Extra: {item.addedExtras.map(e => e.name).join(', ')}</p>}
                            {item.notes && <p>Nota: <em>{item.notes}</em></p>}
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <QuantitySelector 
                          quantity={item.quantity} 
                          onQuantityChange={(newQuantity) => onUpdateQuantity(item.id, newQuantity)} 
                        />
                        <span className="text-lg font-semibold text-amber-400">€{(item.finalPrice * item.quantity).toFixed(2)}</span>
                        <button onClick={() => onRemoveItem(item.id)} className="text-gray-500 hover:text-red-500" aria-label="Rimuovi articolo"><TrashIcon className="h-4 w-4"/></button>
                      </div>
                    </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 border-t border-gray-700 bg-gray-900/80 backdrop-blur-sm">
            <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Modalità di Ritiro</label>
                  <div className="grid grid-cols-2 gap-2 rounded-md p-1 bg-gray-700">
                      <button onClick={() => setDeliveryType('pickup')} className={`w-full py-2 text-sm rounded transition-all flex items-center justify-center gap-2 ${deliveryType === 'pickup' ? 'bg-amber-500 text-gray-900 font-bold shadow-md' : 'text-white hover:bg-gray-600'}`}>
                        <PickupIcon className="h-5 w-5"/> Ritiro in Sede
                      </button>
                      <button onClick={() => setDeliveryType('delivery')} className={`w-full py-2 text-sm rounded transition-all flex items-center justify-center gap-2 ${deliveryType === 'delivery' ? 'bg-amber-500 text-gray-900 font-bold shadow-md' : 'text-white hover:bg-gray-600'}`}>
                        <DeliveryIcon className="h-5 w-5"/> Consegna (+€{DELIVERY_FEE.toFixed(2)})
                      </button>
                  </div>
                </div>
                {deliveryType === 'pickup' && (
                    <div className="text-center bg-gray-700/50 p-3 rounded-md">
                        <p className="text-sm font-semibold text-white">Indirizzo per il ritiro:</p>
                        <p className="text-xs text-gray-300">{RESTAURANT_ADDRESS}</p>
                    </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="customerName" className="block text-sm font-medium text-gray-300 mb-1">Nome e Cognome</label>
                        <input id="customerName" type="text" value={customerName} onChange={e => setCustomerName(e.target.value)} className="w-full bg-gray-700 text-white border border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Mario Rossi" />
                    </div>
                    <div>
                        <label htmlFor="timeSlot" className="block text-sm font-medium text-gray-300 mb-1">Orario</label>
                        <select id="timeSlot" value={timeSlot} onChange={e => setTimeSlot(e.target.value)} disabled={isLoadingTimes} className="w-full bg-gray-700 text-white border border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-amber-500 outline-none disabled:opacity-50">
                            <option value="asap">Il prima possibile</option>
                            {isLoadingTimes ? (
                                <option disabled>Caricamento orari...</option>
                            ) : (
                                timeSlots.map(slot => <option key={slot} value={slot}>{slot}</option>)
                            )}
                        </select>
                    </div>
                </div>

                {deliveryType === 'delivery' && (
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-300 mb-1">Indirizzo di consegna</label>
                    <div className="flex gap-2">
                      <input id="address" type="text" value={address} onChange={e => setAddress(e.target.value)} className="w-full bg-gray-700 text-white border border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Via, numero civico, città" />
                      <button onClick={handleGetLocation} disabled={isLocating} className="p-2 bg-blue-600 rounded-md hover:bg-blue-500 disabled:bg-gray-500 flex items-center justify-center" aria-label="Rileva posizione GPS">
                        {isLocating ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <LocationMarkerIcon className="h-5 w-5"/>}
                      </button>
                    </div>
                  </div>
                )}
            </div>
            <div className="mt-6">
                <div className="flex justify-between items-center text-xl font-bold mb-4">
                <span>Totale</span>
                <span>€{finalTotalPrice.toFixed(2)}</span>
                </div>
                <button
                onClick={handleSendWhatsApp}
                className="w-full bg-green-500 text-white font-bold py-3 px-4 rounded-md hover:bg-green-600 transition-colors duration-300"
                >
                Invia Ordine su WhatsApp
                </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;