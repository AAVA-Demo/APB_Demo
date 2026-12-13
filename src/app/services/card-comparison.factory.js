(function(){
'use strict';
angular.module('creditCardApp').factory('CardComparisonFactory',[function(){
return{
compare:function(cards){
if(!cards||cards.length===0)return null;
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var totalBalance=cards.reduce(function(sum,c){return sum+c.currentBalance;},0);
var totalAvailable=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
var avgUtilization=(totalBalance/totalCreditLimit*100).toFixed(2);
return{
cards:cards,
comparisonMetrics:{
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailable,
totalCurrentBalance:totalBalance,
averageUtilization:avgUtilization
}
};
},
compareCards:function(selectedCards){
return this.compare(selectedCards);
}
};
}]);
})();