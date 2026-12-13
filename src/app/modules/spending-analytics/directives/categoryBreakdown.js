(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('categoryBreakdown',[function(){
return{restrict:'E',scope:{data:'='},template:'<div><canvas id="categoryBreakdownCanvas" width="400" height="200"></canvas></div>',link:function(scope,element){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
const ctx=element.find('canvas')[0].getContext('2d');
const labels=newData.map(function(item){return item.categoryName;});
const values=newData.map(function(item){return item.totalAmount;});
new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Spending',data:values,backgroundColor:'#36A2EB'}]},options:{responsive:true}});
}
});
}};
}]);
})();