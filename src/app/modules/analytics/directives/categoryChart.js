(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<div><canvas id="categoryChartCanvas" width="400" height="200"></canvas></div>',link:function(scope,element){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
const ctx=element.find('canvas')[0].getContext('2d');
const labels=newData.map(function(item){return item.category;});
const values=newData.map(function(item){return item.totalAmount;});
new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true}});
}
});
}};
}]);
})();