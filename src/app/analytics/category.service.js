(function(){
'use strict';
angular.module('spendingAnalytics').service('CategoryService',function(){
var self=this;
var categoryMap={
'starbucks':'Food & Dining',
'restaurant':'Food & Dining',
'cafe':'Food & Dining',
'shell':'Fuel',
'gas':'Fuel',
'exxon':'Fuel',
'amazon':'Shopping',
'walmart':'Shopping',
'target':'Shopping',
'delta':'Travel',
'united':'Travel',
'hotel':'Travel',
'netflix':'Entertainment',
'spotify':'Entertainment',
'cinema':'Entertainment',
'electric':'Utilities',
'water':'Utilities',
'internet':'Utilities',
'cvs':'Healthcare',
'pharmacy':'Healthcare',
'hospital':'Healthcare',
'udemy':'Education',
'coursera':'Education',
'university':'Education'
};
self.categorize=function(transaction){
if(transaction.category){
return transaction.category;
}
var merchant=(transaction.merchantName||'').toLowerCase();
for(var key in categoryMap){
if(merchant.indexOf(key)!==-1){
return categoryMap[key];
}
}
return'Miscellaneous';
};
});
})();