(function(){
'use strict';
angular.module('analyticsModule').service('CategoryFilterService',[function(){
var self=this;
self.currentFilter=null;
self.setFilter=function(category){
self.currentFilter=category;
};
self.getFilter=function(){
return self.currentFilter;
};
self.clearFilter=function(){
self.currentFilter=null;
};
}]);
})();