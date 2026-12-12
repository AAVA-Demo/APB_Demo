(function(){
'use strict';
angular.module('spendingAnalytics').factory('CategoryMapperFactory',[function(){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const categoryKeywords={'Food & Dining':['restaurant','cafe','food','dining','pizza','burger'],'Fuel':['gas','fuel','petrol','shell','exxon'],'Shopping':['store','shop','mall','amazon','walmart','target'],'Travel':['airline','hotel','travel','uber','lyft','taxi'],'Entertainment':['movie','cinema','netflix','spotify','game'],'Utilities':['electric','water','internet','phone','utility'],'Healthcare':['hospital','pharmacy','doctor','clinic','health'],'Education':['school','university','college','course','tuition'],'Miscellaneous':[]};
function mapCategory(merchantName){
if(!merchantName){return'Miscellaneous';}
const lower=merchantName.toLowerCase();
for(let cat in categoryKeywords){
if(categoryKeywords[cat].some(function(kw){return lower.includes(kw);})){return cat;}}
return'Miscellaneous';
}
return{CATEGORIES:CATEGORIES,mapTransactions:function(transactions){
return transactions.map(function(txn){
return angular.extend({},txn,{category:txn.category||mapCategory(txn.merchantName)});
});}};
}]);
})();