(function(){
'use strict';
angular.module('analytics.module').directive('categoryChart',[function(){
return{
restrict:'E',scope:{data:'=',onCategoryClick:'&'},template:'<canvas id="categoryChart" width="400" height="200"></canvas>',link:function(scope,element,attrs){
let chart=null;
function renderChart(data){
if(!data||!data.categories)return;
const labels=data.categories.map(c=>c.categoryName);
const spendData=data.categories.map(c=>c.totalSpent);
const ctx=element.find('canvas')[0].getContext('2d');
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:spendData,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,onClick:function(evt,item){
if(item.length>0){
const index=item[0].index;
const category=data.categories[index];
scope.$apply(function(){
scope.onCategoryClick({category:category});
});
}
}}});
}
scope.$on('categoryDataUpdated',function(event,data){
renderChart(data);
});
scope.$watch('data',function(newVal){
if(newVal){
renderChart(newVal);
}
});
}
};
}]);
})();