(function(){
'use strict';
angular.module('analytics.insights').directive('visualizationDirective',[function(){
return{
restrict:'E',scope:{chartData:'='},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chart=null;
function render(){
if(chart){chart.destroy();}
if(!scope.chartData||!scope.chartData.categoryData){return;}
var labels=scope.chartData.categoryData.map(function(c){return c.category;});
var values=scope.chartData.categoryData.map(function(c){return c.totalSpend;});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true}});
}
scope.$on('renderCharts',function(event,data){
scope.chartData=data;
render();
});
scope.$watch('chartData',function(newVal){
if(newVal){render();}
},true);
}
};
}]);
})();