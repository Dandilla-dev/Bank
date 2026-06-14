import {useState} from "react";
import {deposit, withdraw} from "../actions/accountActions.js";
import {useDispatch} from "react-redux";

const Operation = () => {
    const [sum, setSum] = useState(0);
    const dispatch = useDispatch();

    return (
        <div className={'flex justify-center'}>
            <button
                className={'bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg'}
                onClick={() => dispatch(withdraw(sum))}
            >Withdraw
            </button>
            <input
                className={'text-center font-bold text-white border rounded-lg mx-2'}
                onChange={(e) => setSum(+e.target.value)}
                value={sum}
                type="number"
                min={0}
            />
            <button
                className={'bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg'}
                onClick={() => dispatch(deposit(sum))}
            >Deposit
            </button>
        </div>
    )
}

export default Operation;