(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',['CATEGORIES_CONSTANT',function(CATEGORIES_CONSTANT){
this.getCategories=function(){
return CATEGORIES_CONSTANT;
};
this.classifyTransaction=function(transaction){
var merchant=(transaction.merchantName||'').toLowerCase();
var desc=(transaction.description||'').toLowerCase();
if(merchant.includes('restaurant')||merchant.includes('food')||desc.includes('dining'))return 'Food & Dining';
if(merchant.includes('gas')||merchant.includes('fuel')||merchant.includes('petrol'))return 'Fuel';
if(merchant.includes('shop')||merchant.includes('store')||merchant.includes('mall'))return 'Shopping';
if(merchant.includes('airline')||merchant.includes('hotel')||desc.includes('travel'))return 'Travel';
if(merchant.includes('movie')||merchant.includes('entertainment')||merchant.includes('theater'))return 'Entertainment';
if(merchant.includes('electric')||merchant.includes('water')||merchant.includes('utility'))return 'Utilities';
if(merchant.includes('hospital')||merchant.includes('pharmacy')||merchant.includes('clinic'))return 'Healthcare';
if(merchant.includes('school')||merchant.includes('university')||merchant.includes('education'))return 'Education';
return 'Miscellaneous';
};
this.classifyTransactions=function(transactions){
var self=this;
return transactions.map(function(t){
if(!t.category)t.category=self.classifyTransaction(t);
return t;
});
};
}]);
})();