(function(){
'use strict';
angular.module('creditCardApp').directive('insightsChart',[function(){
return{
restrict:'E',scope:{data:'=',type:'@'},template:'<canvas id="insightsChart" width="400" height="400"></canvas>',link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var ctx=element.find('canvas')[0];
var labels=newData.map(function(d){return d.category;});
var values=newData.map(function(d){return d.totalAmount;});
new Chart(ctx,{type:scope.type||'bar',data:{labels:labels,datasets:[{label:'Spending',data:values,backgroundColor:'#36A2EB'}]},options:{responsive:true}});
}
});
}
};
}]);
})();