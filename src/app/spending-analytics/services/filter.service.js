(function(){
'use strict';
angular.module('spendingAnalytics')
.service('FilterService',[function(){
var self=this;
var currentFilters={
dateRange:{from:getDefaultFromDate(),to:getDefaultToDate()},
category:null,
cardId:null
};
function getDefaultFromDate(){
var date=new Date();
date.setMonth(date.getMonth()-12);
return date.toISOString().substring(0,10);
}
function getDefaultToDate(){
return new Date().toISOString().substring(0,10);
}
self.getFilters=function(){
return angular.copy(currentFilters);
};
self.setFilters=function(filters){
angular.extend(currentFilters,filters);
};
self.resetFilters=function(){
currentFilters={
dateRange:{from:getDefaultFromDate(),to:getDefaultToDate()},
category:null,
cardId:null
};
};
}]);
})();