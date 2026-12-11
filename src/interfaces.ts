export interface InputInterface{
    type: string
    name: string
    placeholder: string
    oldValue?: string
    label?: string;
    colMd?: number;

}
export interface LoginInterface{
    email: string
    password : string
}

export interface RegisterInterface{
    first_name: string
    last_name : string
    user_name : string
    email:string
    password:string
    password_confirmation:string
    profile_image:File| null
}

export interface ItemInterface{
    id: number;
    name: string;
    price: string;
    image: string;
    created_at: string;
    updated_at: string;
}
export interface AddItemInterface extends Omit<ItemInterface, 'id' | 'created_at' | 'updated_at' | 'image'> {
    image: File|null
    submit?: boolean
}