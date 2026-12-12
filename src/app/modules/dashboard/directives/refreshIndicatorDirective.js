(function(){
'use strict';
angular.module('dashboardModule').directive('refreshIndicator',[function(){
return{restrict:'E',scope:{isLoading:'='},template:'<div class="refresh-indicator" ng-show="isLoading"><span class="glyphicon glyphicon-refresh spinning"></span> Updating...</div>'};
}]);
})();