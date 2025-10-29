// 懒加载路由
const Test = () => import('./Test.vue')
export default {
  path: '/test', 
  name: 'Test',
  component: Test,
  children: [
  ]
}
