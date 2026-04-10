import { use } from "react";


const Pricing = ({pricingJSONProps}) => {


    const pricingObject = use(pricingJSONProps)
    const arrayOfThreeObjects = pricingObject.pricing_plans


    return (
        <div className="grid grid-cols-3 gap-5">

{
arrayOfThreeObjects.map(eachObject => <div key={eachObject.id} className="bg-blue-500">
    <h2 className="text-2xl text-center">{eachObject.name}</h2>
    <h2 className="text-2xl text-center">{eachObject.duration}</h2>
    <h2 className="text-2xl text-center">{eachObject.price} taka</h2>
    <h2 className="text-2xl text-center">{eachObject.description}</h2>

<b>Features :
{eachObject.features.map(el => <p key={el}>{el}</p>)}
</b>
<br></br>
<b>Limitations :
{eachObject.limitations.map(el => <p key={el}>{el}</p>)}
</b>


</div>)
}
</div>
);
};

export default Pricing;