(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="categoryChart" width="400" height="300"></canvas>'
};
}]);
})();