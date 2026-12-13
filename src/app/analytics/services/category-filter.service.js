(function(){
'use strict';
angular.module('creditCard.analytics').service('CategoryFilterService',function(){
var self=this;
var SPENDING_CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var currentFilter=null;
self.getCategories=getCategories;
self.updateFilter=updateFilter;
self.getCurrentFilter=getCurrentFilter;
function getCategories(){
return SPENDING_CATEGORIES;
}
function updateFilter(category){
currentFilter=category;
}
function getCurrentFilter(){
return currentFilter;
}
});
})();