function toggleDetail(e){
    const target = $(e.target)

    if($(target).hasClass("active")){
        $(target).html("More Info").removeClass("active")
    } else{
        $(target).html("Less Info").addClass("active")

    }
    const item = $(target).parents(".about-exp-item")
    const detail = $(item).children(".about-exp-item-detail")

    $(detail).slideToggle()

}

function onFormSubmit(e){
    e.preventDefault()
    const email = $("#inp_email")
    const subject = $("#inp_subject")
    const message = $("#inp_message")

    if(!$(email).val()){
        alert("Form Email Harus Diisi")
    } else if(!$(subject).val()){
        alert("Form Subject Harus Diisi")
    } else if(!$(message).val()){
        alert("Form Message Harus Diisi")
    } else{
        $(email).val("")
        $(subject).val("")
        $(message).val("")
        alert("Form Submitted")
    }
}