(function(){
'use strict';
angular.module('dashboardModule').service('MetricsCalculatorService',[function(){
var self=this;
self.calculateTotalLimit=function(cards){
if(!cards||cards.length===0)return 0;
return cards.reduce(function(sum,card){
return sum+(card.creditLimit||0);
},0);
};
self.calculateAvailableCredit=function(cards){
if(!cards||cards.length===0)return 0;
return cards.reduce(function(sum,card){
return sum+(card.availableCredit||0);
},0);
};
self.calculateOutstanding=function(cards){
if(!cards||cards.length===0)return 0;
return cards.reduce(function(sum,card){
return sum+(card.outstandingAmount||0);
},0);
};
}]);
})();