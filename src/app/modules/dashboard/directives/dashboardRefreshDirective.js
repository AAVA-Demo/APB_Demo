(function(){
'use strict';
angular.module('dashboardModule').directive('dashboardRefresh',['$interval',function($interval){
return{
restrict:'E',
scope:{
onRefresh:'&'
},
template:'<button class="btn btn-primary" ng-click="refresh()"><i class="glyphicon glyphicon-refresh"></i> Refresh</button>',
link:function(scope,element,attrs){
scope.refresh=function(){
scope.onRefresh();
};
}
};
}]);
})();