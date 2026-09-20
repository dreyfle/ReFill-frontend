import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { useEffect, useState } from "react"
import { useMediaQuery } from "react-responsive";

function formatAttributeLabel(str) {
  return str
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, c => c.toUpperCase())
}

export function ItemForm({
    form_method
  }) {
  
  const isDesktop = useMediaQuery({ minWidth: 768 });
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState({});



  useEffect(()=>{
    // insert API call to get lists of all CATEGORIES and all BRANDS
    const attribute_schema = ["tip_size", "color"]

    const attribute_label = attribute_schema.map(item=> (
      formatAttributeLabel(item)
    ))

    setCategory(prev => ({
      ...prev,
      attribute_label,
      attribute_schema,
    }))

  }, [])

  return (
    // <div className="flex min-h-screen items-center justify-center">
      <Drawer modal={true} direction={isDesktop ? "right" : "bottom"} disablePreventScroll={false} open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild><Button>Open</Button></DrawerTrigger>
        <DrawerContent>
          <DrawerHeader className="text-left">
            <DrawerTitle>Add an Item</DrawerTitle>
            <DrawerDescription>Create a new Item under a Category & Brand.</DrawerDescription>
          </DrawerHeader>
          {/* <div className="overflow-y-auto"> */}
            {/* FORM INPUTS */}
            <div className="w-full p-4">
              <form id="item-form">
                <FieldGroup>
                  {/* CATEGORY */}
                  <Combobox items={["Pen", "Pen Refill"]} modal={true} className="z-100">
                    <ComboboxInput id="form-category" placeholder="Category" required showClear autoFocus/>
                    <ComboboxContent>
                      <ComboboxEmpty>No category found.</ComboboxEmpty>
                      <ComboboxList>
                        {(item) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                  {/* BRAND */}
                  <Combobox items={["Brand1", "Brand2", "Brand3"]} modal={true} className="z-100"> 
                    <ComboboxInput id="form-brand" placeholder="Brand" required showClear/>
                    <ComboboxContent>
                      <ComboboxEmpty>No brand found.</ComboboxEmpty>
                      <ComboboxList>
                        {(item) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                  <Separator />
                  {/* ITEM NAME */}
                  <Input placeholder="Name" required />
                  <Input type="number" placeholder="Price" min={0} required />
                  <Field orientation="horizontal" className="grid w-full grid-cols-2 gap-4 ">
                    <Input type="number" placeholder="Stock on Hand" min={0} required />
                    <Input type="number" placeholder="Target Stock" min={0} required />
                  </Field>
                  <Separator />
                  
                  {
                    category?.attribute_label ? (
                      <>
                        {
                          category?.attribute_label.map((att, index) =>(
                            <Input key={att} placeholder={att} required/>
                          ))
                        }
                      </>
                    ) : (
                      <>
                        <Skeleton />
                      </>
                    )
                  }
                  
                </FieldGroup>
              </form>
            </div>
            <DrawerFooter className="mt-0 pt-2">
              <Button type="submit" form="item-form" className="w-full">Submit</Button>
              <DrawerClose asChild>
                <Button variant="outline" className="w-full">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          {/* </div> */}
        </DrawerContent>
      </Drawer>
    // </div>
  )
}