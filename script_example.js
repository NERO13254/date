function validateDate(str){
    if(!str || str === "") return {
        status:false,
        message : "La fecha ingresada es invalida , asegurese de ingresar una fecha correcta"
    }

    const dateRegex = /^\d{1,2}\/\d{1,2}\/\d{4}$/;
    if (!dateRegex.test(str)) {
        return { 
            status: false, 
            message: "Formato inválido o caracteres no permitidos. Use solo números enteros: Día/Mes/Año (4 dígitos => 2026)" 
        }
    }
    const fragmentDate = str.split("/");
    const day       = parseInt(fragmentDate[0],10);
    const month     = parseInt(fragmentDate[1],10);
    const fullYear  = fragmentDate[2];

    if(day <= 0 || month <= 0 || parseInt(fullYear) <=0 ) return {
        status : false, 
        message:"Debe ingresar un valores mayor a 0"
    }

    if(month > 12) return {status : false , message : "El mes es incorrecto , como máximo 12 "}
    if(fullYear.length !==4) return {status : false , message: "El año es invalido , ingrese el año completo"}

    const monthsAndDays = [
        {month : 1 , days : 31},
        {month : 2 , days : 28},
        {month : 3 , days : 31},
        {month : 4 , days : 30},
        {month : 5 , days : 31},
        {month : 6 , days : 30},
        {month : 7 , days : 31},
        {month : 8 , days : 31},
        {month : 9 , days : 30},
        {month : 10 , days : 31},
        {month : 11 , days : 30},
        {month : 12 , days : 31},
    ];

    let badDay = false
    monthsAndDays.forEach(obj => {
        if(month === obj.month && day > obj.days) badDay = true;
    })

    if(badDay) return {status : false , message: "El día del mes es invalido , corrobore el día . No son validos los días bisiestos"}
    
    return { status : true }

}
module.exports = { validateDate }
