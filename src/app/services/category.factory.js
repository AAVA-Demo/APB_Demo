(function(){
'use strict';
angular.module('creditCardApp').factory('CategoryFactory',[function(){
var categoryMapping={'Restaurant':'Food & Dining','Gas Station':'Fuel','Amazon':'Shopping','Mall':'Shopping','Airline':'Travel','Cinema':'Entertainment','Electric Company':'Utilities','Hospital':'Healthcare','University':'Education'};
return{categorize:function(transaction){
var merchant=transaction.merchantName||'';
for(var key in categoryMapping){
if(merchant.indexOf(key)!==-1)return categoryMapping[key];
}
return'Miscellaneous';
}};
}]);
})();