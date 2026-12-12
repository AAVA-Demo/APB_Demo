(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="categoryAnalyticsChart" width="400" height="300"></canvas>'
};
}]);
})();