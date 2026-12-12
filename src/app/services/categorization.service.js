(function(){
'use strict';
angular.module('creditCardApp').factory('CategorizationService',[function(){
var categoryRules={'Restaurant':'Food & Dining','Cafe':'Food & Dining','Starbucks':'Food & Dining','Gas':'Fuel','Fuel':'Fuel','Petrol':'Fuel','Mall':'Shopping','Store':'Shopping','Amazon':'Shopping','Airline':'Travel','Hotel':'Travel','Uber':'Travel','Cinema':'Entertainment','Theater':'Entertainment','Netflix':'Entertainment','Electric':'Utilities','Water':'Utilities','Internet':'Utilities','Hospital':'Healthcare','Pharmacy':'Healthcare','Clinic':'Healthcare','University':'Education','School':'Education','Course':'Education'};
return{
categorizeTransactions:function(transactions){
return transactions.map(function(txn){
if(txn.category){return txn;}
var merchant=txn.merchant||'';
var description=txn.description||'';
var detectedCategory='Miscellaneous';
for(var key in categoryRules){
if(merchant.indexOf(key)!==-1||description.indexOf(key)!==-1){
detectedCategory=categoryRules[key];
break;
}
}
txn.category=detectedCategory;
return txn;
});
}
};
}]);
})();