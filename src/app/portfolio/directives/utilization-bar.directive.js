(function(){
'use strict';
angular.module('portfolioManagement').directive('utilizationBar',function(){
return{
restrict:'E',
scope:{utilization:'='},
template:'<div class="utilization-bar"><div class="fill" ng-class="barClass" ng-style="{width:utilization+\'%\'}"></div></div>',
link:function(scope){
scope.$watch('utilization',function(val){
if(val<50){
scope.barClass='utilization-low';
}else if(val<80){
scope.barClass='utilization-medium';
}else{
scope.barClass='utilization-high';
}
});
}
};
});
})();