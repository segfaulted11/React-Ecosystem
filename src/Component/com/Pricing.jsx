import { CircleCheckBig } from "lucide-react";
import { use } from "react";

const Pricing = ({pricingJSONProps}) => {

    const pricingObject = use(pricingJSONProps)
    const arrayOfThreeObjects = pricingObject.pricing_plans

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

{
arrayOfThreeObjects.map(eachObject => <div key={eachObject.id} className="bg-blue-900 text-blue-200">
    <h2 className="text-2xl text-center">{eachObject.name}</h2>
    <h2 className="text-2xl text-center">{eachObject.duration}</h2>
    <h2 className="text-2xl text-center">{eachObject.price} taka</h2>
    <h2 className="text-2xl text-center">{eachObject.description}</h2>

<b>Features :
{eachObject.features.map(el => <p key={el} className="flex"> <CircleCheckBig/> {el}</p>)}
</b>
<br></br>
<b>Limitations :
{eachObject.limitations.map(el => <p key={el}>{el}</p>)}
</b>


<button className="btn w-full bg-mauve-700">Subscribe</button>
</div>

)

}

</div>

);

};

export default Pricing;