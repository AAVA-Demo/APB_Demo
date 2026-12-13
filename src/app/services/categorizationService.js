(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',[function(){
const self=this;
const validCategories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.validateCategories=function(transactions){
return transactions.map(function(t){
if(!t.category||validCategories.indexOf(t.category)===-1){
t.category='Miscellaneous';
}
return t;
});
};
self.getCategories=function(){
return validCategories;
};
}]);
})();