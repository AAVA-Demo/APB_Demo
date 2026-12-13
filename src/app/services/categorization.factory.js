(function(){
'use strict';
angular.module('creditCardApp').factory('CategorizationFactory',[function(){
var categories={'starbucks':'Food & Dining','mcdonalds':'Food & Dining','shell':'Fuel','chevron':'Fuel','amazon':'Shopping','walmart':'Shopping','delta':'Travel','uber':'Travel','netflix':'Entertainment','spotify':'Entertainment','electric':'Utilities','water':'Utilities','cvs':'Healthcare','walgreens':'Healthcare','coursera':'Education','udemy':'Education'};
return{
categorize:function(transaction){
if(transaction.category){return transaction.category;}
var merchant=(transaction.merchantName||'').toLowerCase();
for(var key in categories){
if(merchant.indexOf(key)!==-1){return categories[key];}
}
return'Miscellaneous';
}
};
}]);
})();