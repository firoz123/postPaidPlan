// components/PlanCard.tsx
type PlanProps = {
  title: string;
  price: number;
  duration?: string;
  vat?: string;
  data: {
    old?: string;
    current: string;
    label: string;
  };
  minutes: {
    value: string;
    label: string;
  };
  benefits: string[];
  limitedOffer?: string;
  extraOffer?: string;
  popular?: boolean;
};

export default function PlanCard({ 
    title, 
    price,
    duration, 
    vat = "5% VAT", 
    data, 
    minutes,
    benefits,
    limitedOffer,  
    extraOffer, 
    popular }: PlanProps) {
  return (
    <>
    {popular && (
        <span className="text-xs bg-blue-950 rounded-se-md rounded-ss-md text-white px-2 py-1 absolute top-0 left-3">
          Most Popular
        </span>
      )}    
    <div
      className="p-4 mt-5 shadow-md bg-white plancard">     
      <h3 className="text-sm font-medium mt-2 text-pink-400 mb-0">You Pay</h3>
      <p className="text-xl font-bold text-pink-400 m-0">AED {price}<span className="text-sm font-normal">/month</span></p>
      <p className="text-xs text-gray-500 mt-1">{duration} + {vat}</p>
      <div className="my-4 border-t border-gray-300"></div>
      {/* Plan Title */}
      <p className="text-sky-400 font-normal">You Get</p>
      <h2 className="text-xl font-bold text-sky-400">{title}</h2>
      {/* Data & Minutes */}
        <div className="mt-1 space-y-2">
          {data && data.old && (
            <span className="text-gray-400 line-through text-xs me-1">{data.old}</span>
          )}
          {data && (
          <span className="text-gray-800 font-bold text-md">
            {data.current}{" "}
            <span className="font-normal text-gray-700 text-xs">
              {data.label}
            </span>
          </span>
          )}
          {minutes && (
          <p className="text-gray-800 font-bold text-md">
            {minutes.value}{" "}
            <span className="font-normal text-xs text-gray-700">
              {minutes.label}
            </span>
          </p>
          )}
        </div>
        <div className="my-4 border-t border-gray-300"></div>
      <ul className="mt-4 space-y-2 text-xs text-gray-600">
        {benefits.map((b, i) => (
          <li key={i}><svg className="inline" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"></path></svg> {b}</li>
        ))}
      </ul>
      <div className="my-4 border-t border-gray-300"></div>
          {/* Extra Offers */}
      {limitedOffer && (        
          <div className="mb-4">
            <span className="limited-offer text-white text-xs px-2 py-1 rounded-full">
              {limitedOffer}
            </span>          
          </div>         
      )}
      {extraOffer && (
        <>
        <p className="text-xs text-gray-700 mb-4">{extraOffer}</p>
        </>
      )}
      
      <div className="grid gap-6 grid-cols-2 mt-4 pt-6 border-t border-gray-300 card-footer">
        <a href="#" className="text-xs pt-2">What You get</a>
        <button className="border-pink-400 border text-pink-400 hover:text-white py-2 rounded-lg hover:bg-pink-600">
            Select
        </button>
      </div>
      </div>
      </>
  );
}