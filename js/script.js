$(document).ready(function () {

    // Theme buttons
    $("#style1").click(function () {
        $("body").removeClass().addClass("style1");
    });

    $("#style2").click(function () {
        $("body").removeClass().addClass("style2");
    });

    $("#style3").click(function () {
        $("body").removeClass().addClass("style3");
    });

    // Submit button → clear inputs
    $("button:contains('Submit')").click(function () {
        $("input").val("");
        $("textarea").val("");
        $("select").prop("selectedIndex", 0);
    });

});