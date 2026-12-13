(function(){
'use strict';
angular.module('creditCardApp').service('CategoryClassificationService',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.categorizeTransactions=function(transactions){
return transactions.map(function(t){
if(!t.category||categories.indexOf(t.category)===-1){
t.category='Miscellaneous';
}
return t;
});
};
this.getCategories=function(){
return categories;
};
}]);
})();