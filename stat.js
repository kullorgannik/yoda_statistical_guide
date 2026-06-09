// Varijable



let Q1;
let Q2;
let Q3;
let Q4;
let Q5;
let Q6;
let Q7;
let Q8;
let Q9;
let Q10;
let Q11;






// Prvo pitanje





function funkPitanje1(x) {

    document.getElementById("pitanje1").style.display = "none";

    if (x == 1) {
        Q1 = "Razlike";
        document.getElementById("pitanje2").style.display = "block";
    }
    else if (x == 2) {
        Q1 = "Korelacije";
        document.getElementById("pitanje6").style.display = "block";
    }
    else {
        Q1 = "Regresije";
        document.getElementById("pitanje9").style.display = "block";
    }
}






// Funkcije za korelaciju





function funkPitanje2(x) {

    document.getElementById("pitanje2").style.display = "none";
    document.getElementById("pitanje3").style.display = "block";

    if (x == 1) {
        Q2 = "1";
    }
    else if (x == 2) {
        Q2 = "2";
    }
    else {
        Q2 = "3+";
    }
}

function funkPitanje3(x) {

    document.getElementById("pitanje3").style.display = "none";

    if (x == 1 && Q2 == "1") {
        Q3 = "Nominal";
        document.getElementById("done1").style.display = "block";
    }
    else if (x == 1 && Q2 != "1") {
        Q3 = "Nominal";
        document.getElementById("pitanje5").style.display = "block";
    }
    else if (x == 2 && Q2 == "1") {
        Q3 = "Ordinal";
        document.getElementById("done1").style.display = "block";
    }
    else if (x == 2 && Q2 != "1") {
        Q3 = "Ordinal";
        document.getElementById("pitanje5").style.display = "block";
    }
    else if (x == 3) {
        Q3 = "Interval";
        document.getElementById("pitanje4").style.display = "block";
    }
    else {
        Q3 = "Racio";    
        document.getElementById("pitanje4").style.display = "block";
    }
}

function funkPitanje4(x) {

    document.getElementById("pitanje4").style.display = "none";

    if (x == 1 && Q2 == "1") {
        Q4 = "Yes";
        document.getElementById("done1").style.display = "block";
    }
    if (x == 1 && Q2 != "1") {
        Q4 = "Yes";
        document.getElementById("pitanje5").style.display = "block";
    }
    if (x == 2 && Q2 == "1") {
        Q4 = "No";
        document.getElementById("done1").style.display = "block";
    }
    if (x == 2 && Q2 != "1") {
        Q4 = "No";
        document.getElementById("pitanje5").style.display = "block";
    }
    else {
    }
}

function funkPitanje5(x) {

    document.getElementById("pitanje5").style.display = "none";
    document.getElementById("done1").style.display = "block";

    if (x == 1) {
        Q5 = "Yes";
    }
    else {
        Q5 = "No";
    }
}

// Rezultat 

function funkTestRazlike() {

    if (Q2 == "1" && (Q3 == "Interval" || Q3 == "Racio") && Q4 == "Yes") {
        swal("One sample t-test", "Shall you use!");
    }
    else if ((Q2 == "1" || Q2 == "2") && (Q3 != "Nominal") && Q4 != "Yes" && Q5 == "Yes") {
        swal("Wilcoxon's signed rank test", "Shall you use!");
    }
    else if (Q2 != "2" && Q3 == "Nominal" && Q5 != "Yes") {
        swal("Pearson's Chi square test", "Shall you use!");
    }
    else if (Q2 == "2"  && (Q3 == "Interval" || Q3 == "Racio") && Q4 == "Yes" && Q5 == "No") {
        swal("T-test for independent samples", "Shall you use!");
    }
    else if (Q2 == "2"  && (Q3 != "Nominal") && Q5 == "No") {
        swal("Mann-Whitney U test", "Shall you use!");
    }
    else if (Q2 == "2"  && Q3 == "Nominal" && Q5 == "No") {
        swal("Fisher's exact test", "Shall you use!");
    }
    else if (Q2 == "2"  && (Q3 == "Interval" || Q3 == "Racio") && Q4 == "Yes" && Q5 == "Yes") {
        swal("T-test for dependent samples", "Shall you use!");
    }
    else if (Q2 == "2"  && Q3 == "Nominal" && Q5 == "Yes") {
        swal("McNemar's test", "Shall you use!");
    }
    else if (Q2 == "3+"  && (Q3 == "Interval" || Q3 == "Racio") && Q4 == "Yes" && Q5 == "No") {
        swal("One Way ANOVA", "Shall you use!");
    }
    else if (Q2 == "3+"  && (Q3 == "Ordinal" || Q3 == "Interval" || Q3 == "Racio") && Q5 == "No") {
        swal("Kruskal-Wallis test", "Shall you use!");
    }
    else if (Q2 == "3+"  && (Q3 == "Interval" || Q3 == "Racio") && Q4 == "Yes" && Q5 == "Yes") {
        swal("Repeated measures ANOVA", "Shall you use!");
    }
    else if (Q2 == "3+"  && (Q3 == "Ordinal" || Q3 == "Interval" || Q3 == "Racio") && Q5 == "Yes" ) {
        swal("Friedman test", "Shall you use!");
    }
    else if (Q2 == "3+"  && Q3 == "Nominal"&& Q5 == "Yes") {
        swal("Cochrane Q", "Shall you use!");

    }

    else {
        swal("There is no such test");

    }
}





//Funkcije za korelacije





function funkPitanje6(x) { 
 
    document.getElementById("pitanje6").style.display = "none";
    document.getElementById("pitanje7").style.display = "block";

    if (x == 1) {
        Q6 = "Nominal";
    }
    else if (x == 2) {
        Q6 = "Ordinal";
    }
    else if (x == 3) {
        Q6 = "Interval";
    }
    else {
        Q6 = "Racio";
    }
}

function funkPitanje7(x) { 

    document.getElementById("pitanje7").style.display = "none";

        if (x == 1) {
            Q7 = "Nominal";
            document.getElementById("done2").style.display = "block";
            }
        else if (x == 2) {
            Q7 = "Ordinal";
            document.getElementById("done2").style.display = "block";
        }        
        else if (x == 3 && (Q6 == "Interval" || Q6 == "Racio")) {
            Q7 = "Interval";
            document.getElementById("pitanje8").style.display = "block";
        }   
        else if (x == 3 && (Q6 != "Interval" || Q6 != "Racio")) {
            Q7 = "Interval";
            document.getElementById("done2").style.display = "block";
        }
        else if (x == 4 && (Q6 == "Interval" || Q6 == "Racio")) {
            Q7 = "Racio";
            document.getElementById("pitanje8").style.display = "block";
        }   
        else if (x == 4 && (Q6 != "Interval" || Q6 != "Racio")) {
            Q7 = "Racio";
            document.getElementById("done2").style.display = "block";
        }
        else {
        }
    
}

function funkPitanje8(x) {

    document.getElementById("pitanje8").style.display = "none";
    document.getElementById("done2").style.display = "block";

    if (x == 1) {
        Q8 = "Yes";
    }
    else {
        Q8 = "No";
    }
}

function funkTestKorelacije() {

    if ((Q6 == "Interval" || Q6 == "Racio") && (Q7 == "Interval" || Q7 == "Racio") && Q8 == "Yes" ) {
        swal("Pearson's r", "Shall you use!");
    }
    else if (((Q6 == "Ordinal" || Q7 == "Ordinal") & (Q6 == "Ordinal" || Q6 == "Interval" || Q6 == "Racio" ) & (Q7 == "Ordinal" || Q7 == "Interval" || Q7 == "Racio" )) || ((Q6 == "Interval" || Q6 == "Racio") && (Q7 == "Interval" || Q7 == "Racio") && Q8 == "No")) {
        swal("Spearman's ρ", "Shall you use!");
    }
    else if ((Q6 == "Nominal"  && Q7 == "Ordinal") || (Q6 == "Ordinal" && Q7 == "Nominal")) {
        swal("Freeman's Theta", "Shall you use!");
    }
    else if (Q6 == "Nominal"  && Q7 == "Nominal") {
        swal("Contingency coefficient C", "Shall you use!");
    }
    else if ((Q6 == "Nominal" || Q7 == "Nominal") && ((Q6 == "Interval" || Q6 == "Racio") || (Q7 == "Interval" || Q7 == "Racio")) ) {
        swal("Eta correlation (η)", "Shall you use!");
    }

    else{
        swal("There is no such correlation!");
    }
}





// Funkcije za Regresije





function funkPitanje9(x) {

    document.getElementById("pitanje9").style.display = "none";
    document.getElementById("pitanje10").style.display = "block";

    if (x == 1) {
        Q9 = "1";
    }
    else {
        Q9 = "2+";
    }
}

function funkPitanje10(x) {

    document.getElementById("pitanje10").style.display = "none";

    if (x == 1) {
        Q10 = "1";
        document.getElementById("pitanje11").style.display = "block";
    }
    else {
        Q10 = "2+";
        document.getElementById("done3").style.display = "block";
    }
}

function funkPitanje11(x) {

    document.getElementById("pitanje11").style.display = "none";
    document.getElementById("done3").style.display = "block";

    if (x == 1) {
        Q11 = "Discrete2";
    }
    else if (x == 2) {
        Q11 = "Discrete3+";
    }
    else {
        Q11 = "Continuous";
    }
}


function funkTestRegresije() {

    if (Q9 == "1" && Q10 == "1" && Q11 == "Continuous") {
        swal("Simple linear regression", "Shall you use!");
    }
    else if (Q9 == "1" && Q10 == "1" && Q11 == "Discrete2") {
        swal("Simple logistic regression", "Shall you use!");
    }
    else if (Q9 == "2+" && Q10 == "1" && Q11 == "Continuous") {
        swal("Multiple linear regression", "Shall you use!");
    }
    else if (Q9 == "2+" && Q10 == "1" && Q11 == "Discrete2") {
        swal("Multiple logistic regression", "Shall you use!");
    }
    else{
        swal("You have reached multivariate statistics. This is as far as this guide could lead you. May the force be with you!");
    }
}








