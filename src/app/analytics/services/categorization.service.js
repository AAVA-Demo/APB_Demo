(function(){
'use strict';
angular.module('analyticsModule').service('CategorizationService',function(){
var categoryMap={
'restaurant':'Food & Dining','grocery':'Food & Dining','cafe':'Food & Dining',
'gas':'Fuel','fuel':'Fuel','petrol':'Fuel',
'amazon':'Shopping','walmart':'Shopping','store':'Shopping',
'airline':'Travel','hotel':'Travel','uber':'Travel',
'movie':'Entertainment','spotify':'Entertainment','netflix':'Entertainment',
'electric':'Utilities','water':'Utilities','internet':'Utilities',
'hospital':'Healthcare','pharmacy':'Healthcare','doctor':'Healthcare',
'university':'Education','school':'Education','books':'Education'
};
this.categorize=function(transaction){
var merchant=(transaction.merchant||'').toLowerCase();
for(var key in categoryMap){
if(merchant.indexOf(key)!==-1){
return categoryMap[key];
}
}
return'Miscellaneous';
};
});
})();