(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getCategories=function(){return categories;};
this.categorizeTransaction=function(txn){
if(txn.category&&categories.indexOf(txn.category)!==-1){return txn.category;}
var desc=(txn.description||'').toLowerCase();
var merchant=(txn.merchantName||'').toLowerCase();
if(desc.includes('restaurant')||desc.includes('food')||merchant.includes('cafe')){return'Food & Dining';}
if(desc.includes('gas')||desc.includes('fuel')||merchant.includes('petrol')){return'Fuel';}
if(desc.includes('shop')||desc.includes('store')||merchant.includes('mall')){return'Shopping';}
if(desc.includes('flight')||desc.includes('hotel')||desc.includes('travel')){return'Travel';}
if(desc.includes('movie')||desc.includes('entertainment')||merchant.includes('theater')){return'Entertainment';}
if(desc.includes('electric')||desc.includes('water')||desc.includes('internet')){return'Utilities';}
if(desc.includes('hospital')||desc.includes('pharmacy')||desc.includes('doctor')){return'Healthcare';}
if(desc.includes('school')||desc.includes('university')||desc.includes('tuition')){return'Education';}
return'Miscellaneous';
};
}]);
})();