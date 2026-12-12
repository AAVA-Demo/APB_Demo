(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',[function(){
var self=this;
var validCategories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.validateCategories=function(transactions){
return transactions.map(function(txn){
if(validCategories.indexOf(txn.category)===-1){
txn.category='Miscellaneous';
}
return txn;
});
};
self.getCategories=function(){
return validCategories;
};
}]);
})();