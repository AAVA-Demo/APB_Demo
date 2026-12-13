(function(){
'use strict';
angular.module('creditCardApp').factory('CategorizationService',[function(){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{
groupByCategory:function(transactions){
if(!transactions||!transactions.length){
return CATEGORIES.map(cat=>({category:cat,totalAmount:0,transactionCount:0,percentageOfTotal:0}));
}
const grouped=transactions.reduce((acc,txn)=>{const cat=txn.category||'Miscellaneous';if(!acc[cat]){acc[cat]={category:cat,totalAmount:0,transactionCount:0};}
acc[cat].totalAmount+=txn.amount||0;acc[cat].transactionCount++;return acc;},{});
const total=transactions.reduce((sum,t)=>sum+(t.amount||0),0);
const result=CATEGORIES.map(cat=>{
const data=grouped[cat]||{category:cat,totalAmount:0,transactionCount:0};
data.percentageOfTotal=total>0?(data.totalAmount/total)*100:0;
return data;
});
return result;
}
};
}]);
})();