import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Alert from "@mui/material/Alert"


const SuccessModal = (props) => {

    console.log(props)  

    return <Modal
        open={props.open}
        onClose={props.onClose}
        aria-labelledby="mֿodal-modal-title"
        aria-describedby="modal-modal-description"

    >
        <Box sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'background.paper',
            width: 700,
            height: 550

        }}>
            <Alert severity="success">{props.success}</Alert>        
        </Box>

    </Modal>

}

export default SuccessModal