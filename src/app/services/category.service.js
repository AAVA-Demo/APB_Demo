(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',[function(){
const self=this;
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const categoryMap=new Map(categories.map(c=>[c,c]));
self.validateCategories=function(transactions){
if(!transactions||!Array.isArray(transactions))return[];
return transactions.map(txn=>{if(!categoryMap.has(txn.category)){txn.category='Miscellaneous';}
return txn;});
};
self.getCategories=function(){
return categories;
};
}]);
})();