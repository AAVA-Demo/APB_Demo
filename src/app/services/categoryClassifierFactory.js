(function(){
'use strict';
angular.module('creditCardApp').factory('categoryClassifierFactory',[function(){
const categoryKeywords={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger','starbucks'],
'Fuel':['gas','fuel','petrol','shell','bp','exxon'],
'Shopping':['shop','store','amazon','walmart','target','mall'],
'Travel':['airline','hotel','travel','uber','lyft','taxi','flight'],
'Entertainment':['movie','cinema','theater','netflix','spotify','game'],
'Utilities':['electric','water','internet','phone','utility','bill'],
'Healthcare':['hospital','pharmacy','doctor','clinic','medical','health'],
'Education':['school','university','college','course','tuition','education'],
'Miscellaneous':[]
};
function classifyTransaction(merchant){
const m=(merchant||'').toLowerCase();
for(const cat in categoryKeywords){
if(categoryKeywords[cat].some(function(kw){return m.includes(kw);}))return cat;
}
return 'Miscellaneous';
}
return{
classifyTransactions:function(transactions){
return transactions.map(function(t){
return angular.extend({},t,{category:t.category||classifyTransaction(t.merchant)});
});
}
};
}]);
})();