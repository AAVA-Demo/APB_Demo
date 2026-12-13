(function(){
'use strict';
angular.module('creditCard.management').factory('CardComparisonFactory',[function(){
return{
compare:function(cards){
if(!cards||cards.length<2){return null;}
var totalLimit=cards.reduce(function(sum,c){return sum+(c.creditLimit||0);},0);
var totalBalance=cards.reduce(function(sum,c){return sum+(c.currentBalance||0);},0);
var totalAvailable=cards.reduce(function(sum,c){return sum+(c.availableCredit||0);},0);
var avgUtilization=totalLimit>0?((totalBalance/totalLimit)*100).toFixed(2):0;
return{cards:cards,totalCreditLimit:totalLimit,totalCurrentBalance:totalBalance,totalAvailableCredit:totalAvailable,avgUtilization:avgUtilization};
}
};
}]);
})();