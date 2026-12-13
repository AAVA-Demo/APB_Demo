(function(){
'use strict';
angular.module('creditCardApp').service('categoryClassificationService',[function(){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.classifyTransactions=function(transactions){
if(!transactions||transactions.length===0)return[];
return transactions.map(t=>{
if(!t.category||!CATEGORIES.includes(t.category)){
t.category=this.inferCategory(t.merchantName||t.description||'');
}
return t;
});
};
this.inferCategory=function(text){
const lower=text.toLowerCase();
if(/restaurant|cafe|food|dining|pizza|burger/.test(lower))return'Food & Dining';
if(/fuel|gas|petrol|station/.test(lower))return'Fuel';
if(/shop|store|mall|retail|amazon|flipkart/.test(lower))return'Shopping';
if(/travel|flight|hotel|uber|taxi|airline/.test(lower))return'Travel';
if(/movie|cinema|entertainment|netflix|spotify/.test(lower))return'Entertainment';
if(/utility|electric|water|internet|mobile|bill/.test(lower))return'Utilities';
if(/hospital|clinic|pharmacy|medical|health/.test(lower))return'Healthcare';
if(/school|university|education|course|tuition/.test(lower))return'Education';
return'Miscellaneous';
};
}]);
})();