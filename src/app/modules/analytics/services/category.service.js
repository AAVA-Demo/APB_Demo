(function(){
'use strict';
angular.module('spendingAnalytics').service('CategoryService',[function(){
var CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var categoryMap=new Map([
['restaurant','Food & Dining'],
['grocery','Food & Dining'],
['gas','Fuel'],
['fuel','Fuel'],
['retail','Shopping'],
['shopping','Shopping'],
['airline','Travel'],
['hotel','Travel'],
['movie','Entertainment'],
['entertainment','Entertainment'],
['electric','Utilities'],
['water','Utilities'],
['hospital','Healthcare'],
['pharmacy','Healthcare'],
['school','Education'],
['university','Education']
]);
this.classifyTransactions=function(transactions){
return transactions.map(function(t){
if(!t.category||t.category===''){
var desc=(t.description||'').toLowerCase();
var merchant=(t.merchantName||'').toLowerCase();
var category='Miscellaneous';
for(var key of categoryMap.keys()){
if(desc.includes(key)||merchant.includes(key)){
category=categoryMap.get(key);
break;
}
}
t.category=category;
}
return t;
});
};
this.getCategories=function(){
return CATEGORIES;
};
}]);
})();