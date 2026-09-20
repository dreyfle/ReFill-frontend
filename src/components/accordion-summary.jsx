import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Plus, 
  Minus,
  PhilippinePeso,
  ArrowUpRightIcon,
  
} from "lucide-react"
import { summary_data } from "../test_data.js" 
import { useEffect, useState } from "react"



function AccordionComponent({level, item_value, trigger_title, content, isFinalElement=false }) {
  
  return (

    <Accordion
      type="multiple"
      className="w-full shadow-sm rounded-tl-lg rounded-bl-lg rounded-br-lg"
      collapsible="true"
    >
      <AccordionItem value={item_value} className="border-r-0 ">
        <AccordionTrigger className="px-4 text-xl">
          <div className="flex justify-between w-full">
            <span className="">
              {trigger_title}
            </span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="flex flex-col text-balance h-full ml-2 pl-4 pt-1">
          {/* {
            Array.isArray(content) ? (
              // displaying the individual items
              content.map((item, index) => (
                <AccordionComponent 
                  key={`${level}-${index}`} 
                  level={level+1} 
                  item_value={`${level}-${index}`} 
                  trigger_title={item?.attributes?.tip_size}  // -- TO CHANGE -- value will depend on filter values
                  content={item} />
              )) 
            ) : content !== null && typeof content === "object" && !(Object.hasOwn(content, "id") && (Object.hasOwn(content, "attributes"))) ? (
              // displaying the category/brand/attribute first
              Object.entries(content).map(([key,value], index) => (
                <AccordionComponent key={`${level}-${index}`} level={level+1} item_value={`${level}-${index}`} trigger_title={key} content={value} />
              ))
            ) : (
              <div key={content?.id} className="pl-4 text-sm">
                <p><strong>SKU:</strong> {content?.sku}</p>
                <p>Qty: {content?.quantity}</p>
                <p>Target: {content?.target_quantity}</p>
              </div>
              
            )
          } */}
          {
            Array.isArray(content) ? (
              // displaying the individual items
              content.map((item, index) => (
                <Card key={`${level}-${index}`}>
                  <CardHeader className="flex flex-wrap items-center justify-between text-xl">
                    <CardTitle className="text-xl">{item?.attributes?.tip_size}</CardTitle>
                    <CardAction className="flex gap-2 items-center flex-wrap">
                      <div className="flex gap-1 flex-end flex-wrap items-center text-base text-gray-600">
                        {/* <span>Quantity:</span>  */}
                        <Badge variant="outline">
                          {/* {item?.quantity} / {item?.target_quantity} */}
                          Quantity: {item?.quantity} / {item?.target_quantity}
                        </Badge>
                      </div>
                      <div className="flex items-center">
                        <Button onClick={()=>alert("Test")} size="icon" className="rounded-full"><Plus/></Button>
                        <Button onClick={()=>alert("Test")} variant="outline" size="icon" className="rounded-full"><Minus/></Button>
                      </div>
                    </CardAction>
                  </CardHeader>
                  <CardContent className="flex flex-wrap items-center gap-1">
                    <Badge>
                      <PhilippinePeso data-icon="inline-start" />
                      {item?.price}
                    </Badge>
                    <Badge asChild variant="secondary">
                      <a href="#link" className="no-underline">
                        Order <ArrowUpRightIcon data-icon="inline-end" />
                      </a>
                    </Badge>
                  </CardContent>
                </Card>
              )) 
            ) : (
              // displaying the category/brand/attribute first
              Object.entries(content).map(([key,value], index) => (
                <AccordionComponent key={`${level}-${index}`} level={level+1} item_value={`${level}-${index}`} trigger_title={key} content={value} />
              ))
            )
          }
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}


export function AccordionSummary() {
  const [summaryData, setSummaryData] = useState({});

  useEffect(()=>{
    setSummaryData(summary_data);
  }, [])

  return (
    <div className="flex flex-col gap-2 m-4 border-r rounded-lg">
      {
        Object.entries(summaryData).map(([key,value], index) => (
          <AccordionComponent 
            key={`1-${index}`} 
            level={1} 
            item_value={`1-${index}`} 
            trigger_title={key} 
            content={value} />
        ))
      }
    </div>
  )
}
