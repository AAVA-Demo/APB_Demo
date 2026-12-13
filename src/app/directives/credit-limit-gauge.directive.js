(function(){
'use strict';
angular.module('creditCardApp').directive('creditLimitGauge',[function(){
return{restrict:'E',scope:{card:'='},template:'<div><div class="text-center"><strong>Credit Utilization</strong></div><div class="progress" style="margin-top:10px;"><div class="progress-bar" ng-class="{\"progress-bar-success\":utilization<50,\"progress-bar-warning\":utilization>=50&&utilization<80,\"progress-bar-danger\":utilization>=80}" role="progressbar" ng-style="{width:utilization+\'%\'}">{{utilization}}%</div></div></div>',link:function(scope){
scope.$watch('card',function(card){
if(card&&card.totalLimit>0){
var used=card.totalLimit-card.availableCredit;
scope.utilization=Math.round((used/card.totalLimit)*100);
}else{scope.utilization=0;}
});
}};
}]);
})();