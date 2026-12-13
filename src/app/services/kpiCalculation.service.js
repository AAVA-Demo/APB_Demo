(function(){
'use strict';
angular.module('creditCardApp').service('kpiCalculationService',[function(){
const self=this;
self.calculateMonthlySpend=function(cards){
let total=0;
const currentMonth=new Date().getMonth();
const currentYear=new Date().getFullYear();
cards.forEach(function(card){
if(card.lastUpdated){
const cardMonth=new Date(card.lastUpdated).getMonth();
const cardYear=new Date(card.lastUpdated).getFullYear();
if(cardMonth===currentMonth&&cardYear===currentYear){
total+=(card.creditLimit-card.availableCredit);
}
}
});
return total;
};
self.calculateTotalCreditLimit=function(cards){
return cards.reduce(function(sum,card){return sum+card.creditLimit;},0);
};
self.calculateTotalAvailableCredit=function(cards){
return cards.reduce(function(sum,card){return sum+card.availableCredit;},0);
};
self.calculateTotalOutstanding=function(cards){
return cards.reduce(function(sum,card){return sum+card.outstandingAmount;},0);
};
}]);
})();