import { useState } from "react"
import Modal from "../../ui/Modal"
import Button from "../../ui/Button"
import CreateCabinForm from "./CreateCabinForm"
import CabinTable from "./CabinTable"

export function AddCabin(){ 
    return (<>
    <Modal>
        <Modal.Open opens = "cabin-form">
            <Button>Add New Cabin</Button>
        </Modal.Open>
        <Modal.Window name = "cabin-form">
            <CreateCabinForm />
        </Modal.Window>
    </Modal>
        </>)
}


// export function AddCabin(){
//     const [isOpenModel, setIsOpenModel] = useState(false)  
//     return<>
//     <Button onClick={() => setIsOpenModel(show => !show)} >Add new cabin</Button>
//     {isOpenModel && <Modal onClose={setIsOpenModel}><CreateCabinForm onCloseModal={setIsOpenModel} /></Modal>}
//     </>
// }