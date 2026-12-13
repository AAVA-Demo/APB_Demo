(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<canvas id="categoryChart"></canvas>',link:function(scope,element){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.categorySpending){
var labels=newData.categorySpending.map(function(c){return c.category;});
var data=newData.categorySpending.map(function(c){return c.totalAmount;});
var ctx=element.find('canvas')[0].getContext('2d');
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:true}});
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}};
}]);
})();